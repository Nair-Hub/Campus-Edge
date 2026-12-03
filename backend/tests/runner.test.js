const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const { runCodeAgainstTests } = require('../runner');

function countRunnerTempDirs() {
  return fs
    .readdirSync(os.tmpdir())
    .filter((name) => name.startsWith('campusedge-run-')).length;
}

test('Runner executes correct Python and JavaScript solutions', async () => {
  const tests = [
    { input: '2 3\n', output: '5', hidden: false },
    { input: '10 20\n', output: '30', hidden: true },
  ];

  const pyRes = await runCodeAgainstTests(
    'python',
    'a, b = map(int, input().split())\nprint(a + b)',
    tests
  );
  assert.equal(pyRes.isCorrect, true);
  assert.equal(pyRes.compileError, null);
  assert.equal(pyRes.results.length, 2);
  assert.ok(pyRes.results.every((r) => r.passed && r.runtimeMs >= 0));

  const jsRes = await runCodeAgainstTests(
    'javascript',
    'const fs = require("fs"); const [a, b] = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number); console.log(a + b);',
    tests
  );
  assert.equal(jsRes.isCorrect, true);
  assert.equal(jsRes.results.length, 2);
});

test('Runner reports wrong answer and preserves stderr', async () => {
  const tests = [{ input: '2 3\n', output: '5', hidden: false }];
  const res = await runCodeAgainstTests('javascript', 'console.log("999");', tests);
  assert.equal(res.isCorrect, false);
  assert.equal(res.results[0].passed, false);
  assert.equal(res.results[0].error, 'Wrong Answer');
  assert.equal(res.results[0].actualOutput, '999');
  assert.equal(res.results[0].expectedOutput, '5');
});

test('Runner terminates infinite loop at 5s timeout and cleans temp dir', async () => {
  const before = countRunnerTempDirs();
  const tests = [{ input: '', output: 'done', hidden: false }];
  const res = await runCodeAgainstTests('javascript', 'while (true) {}', tests);
  assert.equal(res.isCorrect, false);
  assert.equal(res.results[0].passed, false);
  assert.match(res.results[0].error, /Time Limit Exceeded/);
  assert.equal(countRunnerTempDirs(), before);
});

test('Runner reports Java compile errors and cleans temp dir', async () => {
  const before = countRunnerTempDirs();
  const tests = [{ input: '', output: '1', hidden: false }];
  const res = await runCodeAgainstTests('java', 'public class Main { broken syntax }', tests);
  assert.equal(res.isCorrect, false);
  assert.ok(res.compileError && res.compileError.length > 0);
  assert.equal(countRunnerTempDirs(), before);
});
