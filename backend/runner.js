const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const TEST_TIMEOUT_MS = 5000;
const COMPILE_TIMEOUT_MS = 15000;
const MAX_OUTPUT_BYTES = 64 * 1024;

let cachedHasPrlimit = null;
function hasPrlimit() {
  if (cachedHasPrlimit !== null) return cachedHasPrlimit;
  if (process.platform !== 'linux') {
    cachedHasPrlimit = false;
    return false;
  }
  const res = spawnSync('which', ['prlimit'], { encoding: 'utf-8' });
  cachedHasPrlimit = res.status === 0;
  return cachedHasPrlimit;
}

function isRunnableExecutable(binPath, args = ['--version']) {
  try {
    const res = spawnSync(binPath, args, { timeout: 3000, windowsHide: true, encoding: 'utf-8' });
    return !res.error && res.status === 0;
  } catch {
    return false;
  }
}

const resolvedBinCache = {};

function resolvePythonBin() {
  if (resolvedBinCache.python) return resolvedBinCache.python;
  const candidates = [];
  if (process.env.PYTHON_BIN) candidates.push(process.env.PYTHON_BIN);

  if (process.platform === 'win32') {
    const userProfile = process.env.USERPROFILE || '';
    candidates.push(
      path.join(userProfile, 'anaconda3', 'python.exe'),
      path.join(userProfile, 'miniconda3', 'python.exe'),
      'python',
      'python3'
    );
  } else {
    candidates.push('python3', 'python');
  }

  for (const cand of candidates) {
    if (cand && isRunnableExecutable(cand, ['--version'])) {
      resolvedBinCache.python = cand;
      return cand;
    }
  }
  return process.platform === 'win32' ? 'python' : 'python3';
}

function resolveJavaBins() {
  if (resolvedBinCache.java) return resolvedBinCache.java;
  const javaHome = process.env.JAVA_HOME;
  if (javaHome) {
    const javac = path.join(javaHome, 'bin', process.platform === 'win32' ? 'javac.exe' : 'javac');
    const java = path.join(javaHome, 'bin', process.platform === 'win32' ? 'java.exe' : 'java');
    if (isRunnableExecutable(javac, ['-version'])) {
      resolvedBinCache.java = { javac, java };
      return resolvedBinCache.java;
    }
  }

  if (process.env.JAVAC_BIN && process.env.JAVA_BIN) {
    resolvedBinCache.java = { javac: process.env.JAVAC_BIN, java: process.env.JAVA_BIN };
    return resolvedBinCache.java;
  }

  if (process.platform === 'win32') {
    const javaRoot = 'C:\\Program Files\\Java';
    if (fs.existsSync(javaRoot)) {
      const dirs = fs.readdirSync(javaRoot).filter((d) => d.startsWith('jdk')).sort().reverse();
      for (const dir of dirs) {
        const javac = path.join(javaRoot, dir, 'bin', 'javac.exe');
        const java = path.join(javaRoot, dir, 'bin', 'java.exe');
        if (fs.existsSync(javac) && isRunnableExecutable(javac, ['-version'])) {
          resolvedBinCache.java = { javac, java };
          return resolvedBinCache.java;
        }
      }
    }
  }

  resolvedBinCache.java = { javac: 'javac', java: 'java' };
  return resolvedBinCache.java;
}

function killProcessTree(child) {
  if (!child || !child.pid) return;
  try {
    if (process.platform === 'win32') {
      const res = spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
        timeout: 2000,
        windowsHide: true,
      });
      if (res.error || res.status !== 0) {
        child.kill('SIGKILL');
      }
    } else {
      process.kill(-child.pid, 'SIGKILL');
    }
  } catch {
    try {
      child.kill('SIGKILL');
    } catch {
      // ignore already exited
    }
  }
}

function spawnWithLimits(cmd, args, { cwd, stdin = '', timeoutMs = TEST_TIMEOUT_MS }) {
  return new Promise((resolve) => {
    const start = Date.now();
    let stdout = '';
    let stderr = '';
    let outputBytes = 0;
    let settled = false;
    let timedOut = false;
    let outputExceeded = false;

    const child = spawn(cmd, args, {
      cwd,
      stdio: ['pipe', 'pipe', 'pipe'],
      detached: process.platform !== 'win32',
      windowsHide: true,
    });

    const timer = setTimeout(() => {
      if (settled) return;
      timedOut = true;
      killProcessTree(child);
    }, timeoutMs);

    const onChunk = (target, chunk) => {
      outputBytes += chunk.length;
      if (outputBytes > MAX_OUTPUT_BYTES) {
        if (!outputExceeded) {
          outputExceeded = true;
          killProcessTree(child);
        }
        return;
      }
      if (target === 'stdout') stdout += chunk.toString('utf-8');
      else stderr += chunk.toString('utf-8');
    };

    child.stdout.on('data', (chunk) => onChunk('stdout', chunk));
    child.stderr.on('data', (chunk) => onChunk('stderr', chunk));

    child.on('error', (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        exitCode: -1,
        stdout,
        stderr: err.code === 'ENOENT' ? `Runtime or compiler not found: ${cmd}` : err.message,
        runtimeMs: Date.now() - start,
        timedOut: false,
        outputExceeded: false,
        spawnError: err,
      });
    });

    child.on('close', (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        exitCode: code,
        stdout,
        stderr,
        runtimeMs: Date.now() - start,
        timedOut,
        outputExceeded,
        spawnError: null,
      });
    });

    try {
      child.stdin.on('error', () => {});
      child.stdin.end(stdin || '');
    } catch {
      // ignore closed stdin
    }
  });
}

function wrapWithMemoryLimit(cmd, args, language) {
  if (!hasPrlimit()) return { cmd, args };

  // JVM and V8 reserve large virtual address pools, so use prlimit for native/Python processes
  // and language-specific heap flags for Java/Node.
  if (language === 'python' || language === 'c' || language === 'cpp') {
    return {
      cmd: 'prlimit',
      args: ['--as=268435456', '--', cmd, ...args],
    };
  }
  return { cmd, args };
}

function normalizeOutput(text) {
  return String(text || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trimEnd();
}

async function prepareExecution(language, code, tmpDir) {
  const lang = (language || '').toLowerCase();

  if (lang === 'python') {
    const file = path.join(tmpDir, 'main.py');
    fs.writeFileSync(file, code, 'utf-8');
    const pythonBin = resolvePythonBin();
    return { runSpec: wrapWithMemoryLimit(pythonBin, [file], 'python'), compileError: null };
  }

  if (lang === 'javascript') {
    const file = path.join(tmpDir, 'main.js');
    fs.writeFileSync(file, code, 'utf-8');
    return {
      runSpec: { cmd: process.execPath, args: ['--max-old-space-size=256', file] },
      compileError: null,
    };
  }

  if (lang === 'java') {
    const file = path.join(tmpDir, 'Main.java');
    fs.writeFileSync(file, code, 'utf-8');
    const { javac, java } = resolveJavaBins();
    const compileRes = await spawnWithLimits(javac, [file], {
      cwd: tmpDir,
      timeoutMs: COMPILE_TIMEOUT_MS,
    });
    if (compileRes.spawnError || compileRes.exitCode !== 0 || compileRes.timedOut) {
      return {
        runSpec: null,
        compileError: compileRes.timedOut
          ? 'Compilation timed out.'
          : (compileRes.stderr || compileRes.stdout || 'Java compilation failed.').trim(),
      };
    }
    return {
      runSpec: { cmd: java, args: ['-Xmx256m', '-cp', tmpDir, 'Main'] },
      compileError: null,
    };
  }

  if (lang === 'cpp' || lang === 'c') {
    const isCpp = lang === 'cpp';
    const srcFile = path.join(tmpDir, isCpp ? 'main.cpp' : 'main.c');
    const outFile = path.join(tmpDir, process.platform === 'win32' ? 'main.exe' : 'main');
    fs.writeFileSync(srcFile, code, 'utf-8');

    const compiler = isCpp
      ? (process.env.GPP_BIN || 'g++')
      : (process.env.GCC_BIN || 'gcc');
    const compilerArgs = isCpp
      ? ['-O2', '-std=c++17', srcFile, '-o', outFile]
      : ['-O2', '-std=c11', srcFile, '-o', outFile];

    const compileRes = await spawnWithLimits(compiler, compilerArgs, {
      cwd: tmpDir,
      timeoutMs: COMPILE_TIMEOUT_MS,
    });
    if (compileRes.spawnError || compileRes.exitCode !== 0 || compileRes.timedOut) {
      return {
        runSpec: null,
        compileError: compileRes.timedOut
          ? 'Compilation timed out.'
          : (compileRes.stderr || compileRes.stdout || `${lang.toUpperCase()} compilation failed.`).trim(),
      };
    }
    return { runSpec: wrapWithMemoryLimit(outFile, [], lang), compileError: null };
  }

  return { runSpec: null, compileError: `Unsupported language: ${language}` };
}

async function runCodeAgainstTests(language, code, testCases) {
  const supported = ['python', 'javascript', 'java', 'cpp', 'c'];
  const lang = (language || '').toLowerCase();

  if (!supported.includes(lang)) {
    return {
      isCorrect: false,
      compileError: `Unsupported language: ${language}`,
      results: [],
      logs: [`Unsupported language: ${language}`],
      totalRuntimeMs: 0,
    };
  }

  if (!code || typeof code !== 'string' || code.trim() === '') {
    return {
      isCorrect: false,
      compileError: 'Submitted code is empty.',
      results: [],
      logs: ['Error: Submitted code is empty.'],
      totalRuntimeMs: 0,
    };
  }

  if (!Array.isArray(testCases) || testCases.length === 0) {
    return {
      isCorrect: false,
      compileError: 'No test cases configured for this problem.',
      results: [],
      logs: ['Error: No test cases configured for this problem.'],
      totalRuntimeMs: 0,
    };
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'campusedge-run-'));
  try {
    const { runSpec, compileError } = await prepareExecution(lang, code, tmpDir);
    if (compileError) {
      return {
        isCorrect: false,
        compileError,
        results: [],
        logs: [`Compile Error:\n${compileError}`],
        totalRuntimeMs: 0,
      };
    }

    const results = [];
    const logs = [];
    let allPassed = true;
    let totalRuntimeMs = 0;

    for (let i = 0; i < testCases.length; i += 1) {
      const tc = testCases[i];
      const execRes = await spawnWithLimits(runSpec.cmd, runSpec.args, {
        cwd: tmpDir,
        stdin: tc.input,
        timeoutMs: TEST_TIMEOUT_MS,
      });

      totalRuntimeMs += execRes.runtimeMs;

      const expected = normalizeOutput(tc.output);
      const actual = normalizeOutput(execRes.stdout);
      let passed = false;
      let error = '';

      if (execRes.timedOut) {
        error = `Time Limit Exceeded (${TEST_TIMEOUT_MS} ms)`;
      } else if (execRes.outputExceeded) {
        error = 'Output Limit Exceeded (64 KB)';
      } else if (execRes.spawnError || execRes.exitCode !== 0) {
        error = (execRes.stderr || `Process exited with code ${execRes.exitCode}`).trim();
      } else if (actual === expected) {
        passed = true;
      } else {
        error = 'Wrong Answer';
      }

      if (!passed) allPassed = false;

      const item = {
        index: i + 1,
        hidden: Boolean(tc.hidden),
        passed,
        runtimeMs: execRes.runtimeMs,
        stderr: execRes.stderr ? execRes.stderr.trim() : '',
        error,
      };

      if (!tc.hidden) {
        item.input = tc.input;
        item.expectedOutput = expected;
        item.actualOutput = actual;
      }

      results.push(item);

      const label = tc.hidden ? `Test ${i + 1} (Hidden)` : `Test ${i + 1}`;
      if (passed) {
        logs.push(`PASS ${label} (${execRes.runtimeMs} ms)`);
      } else {
        const detail = error || item.stderr || 'Failed';
        logs.push(`FAIL ${label} (${execRes.runtimeMs} ms): ${detail}`);
      }
    }

    return {
      isCorrect: allPassed,
      compileError: null,
      results,
      logs,
      totalRuntimeMs,
    };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

module.exports = {
  runCodeAgainstTests,
  normalizeOutput,
  TEST_TIMEOUT_MS,
  MAX_OUTPUT_BYTES,
};
