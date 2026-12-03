const { DSA_PROBLEMS } = require('../problems/dsaProblems');
const { REFERENCE_SOLUTIONS } = require('../problems/referenceSolutions');
const { runCodeAgainstTests } = require('../runner');

async function validateAllProblems() {
  let failures = 0;

  for (const problem of DSA_PROBLEMS) {
    if (!Array.isArray(problem.test_cases) || problem.test_cases.length < 5) {
      process.stderr.write(`FAIL [${problem.id}] ${problem.title}: fewer than 5 test cases.\n`);
      failures += 1;
      continue;
    }

    const hiddenCount = problem.test_cases.filter((tc) => tc.hidden).length;
    if (hiddenCount < 2) {
      process.stderr.write(`FAIL [${problem.id}] ${problem.title}: fewer than 2 hidden test cases.\n`);
      failures += 1;
      continue;
    }

    const refs = REFERENCE_SOLUTIONS[problem.id];
    if (!refs || !refs.python || !refs.java) {
      process.stderr.write(`FAIL [${problem.id}] ${problem.title}: missing Python or Java reference solution.\n`);
      failures += 1;
      continue;
    }

    for (const lang of ['python', 'java']) {
      const res = await runCodeAgainstTests(lang, refs[lang], problem.test_cases);
      if (!res.isCorrect) {
        failures += 1;
        process.stderr.write(
          `FAIL [${problem.id}] ${problem.title} (${lang}): ${res.compileError || res.logs.join(' | ')}\n`
        );
      } else {
        process.stdout.write(
          `PASS [${problem.id}] ${problem.title} (${lang}) - ${res.results.length} tests (${res.totalRuntimeMs} ms)\n`
        );
      }
    }
  }

  if (failures > 0) {
    process.stderr.write(`\nValidation failed with ${failures} error(s).\n`);
    process.exit(1);
  }

  process.stdout.write(`\nAll ${DSA_PROBLEMS.length} DSA problems passed in Python and Java.\n`);
}

validateAllProblems().catch((err) => {
  process.stderr.write(`Validation crashed: ${err.message}\n`);
  process.exit(1);
});
