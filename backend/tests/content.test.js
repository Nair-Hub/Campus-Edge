const test = require('node:test');
const assert = require('node:assert/strict');
const { ALL_QUESTIONS } = require('../seed');
const { DSA_PROBLEMS } = require('../problems/dsaProblems');
const { APTITUDE_QUESTIONS } = require('../problems/aptitudeQuestions');

test('Content meets minimum counts, unique IDs, tags, and test-case requirements', () => {
  assert.ok(DSA_PROBLEMS.length >= 15, `Expected >= 15 DSA problems, got ${DSA_PROBLEMS.length}`);
  assert.ok(
    APTITUDE_QUESTIONS.length >= 30,
    `Expected >= 30 Aptitude/Reasoning questions, got ${APTITUDE_QUESTIONS.length}`
  );

  const ids = ALL_QUESTIONS.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate question IDs found');

  for (const p of DSA_PROBLEMS) {
    assert.ok(p.starter_code_py && p.starter_code_js && p.starter_code_java && p.starter_code_cpp && p.starter_code_c);
    assert.ok(p.test_cases.length >= 5, `${p.title} needs >= 5 test cases`);
    assert.ok(p.test_cases.filter((t) => t.hidden).length >= 2, `${p.title} needs >= 2 hidden tests`);
    assert.ok(p.company_tags && p.company_tags.length > 0);
    assert.ok(['Easy', 'Medium', 'Hard'].includes(p.difficulty));
  }

  for (const q of APTITUDE_QUESTIONS) {
    assert.ok(Array.isArray(q.options) && q.options.length === 4);
    assert.ok(q.correct_option_index >= 0 && q.correct_option_index < 4);
    assert.ok(q.solution_explanation && q.solution_explanation.length > 10);
    assert.ok(q.company_tags && q.company_tags.length > 0);
    assert.ok(['Easy', 'Medium', 'Hard'].includes(q.difficulty));
  }
});

test('Quantitative aptitude answers match exact mathematical formulas', () => {
  const byId = new Map(APTITUDE_QUESTIONS.map((q) => [q.id, q]));

  // ID 4: (960 - 800) / 800 * 100 = 20%
  assert.equal(byId.get(4).options[byId.get(4).correct_option_index], `${((960 - 800) / 800) * 100}%`);
  // ID 24: 680 / 0.85 = 800
  assert.equal(byId.get(24).options[byId.get(24).correct_option_index], `Rs. ${680 / 0.85}`);
  // ID 25: 1.4 * 0.75 - 1 = 0.05 -> 5%
  assert.equal(byId.get(25).options[byId.get(25).correct_option_index], `${Math.round((1.4 * 0.75 - 1) * 100)}%`);
  // ID 26: (15/12 - 1) * 100 = 25%
  assert.equal(byId.get(26).options[byId.get(26).correct_option_index], `${(15 / 12 - 1) * 100}%`);
  // ID 6: 12 / 1.6 = 7.5 days
  assert.equal(byId.get(6).options[byId.get(6).correct_option_index], `${12 / 1.6} days`);
  // ID 27: 1 / (1/10 + 1/15) = 6 days
  assert.equal(byId.get(27).options[byId.get(27).correct_option_index], `${Math.round(1 / (1 / 10 + 1 / 15))} days`);
  // ID 28: 2 / (1/12 + 1/15 + 1/20) = 10 days
  assert.equal(byId.get(28).options[byId.get(28).correct_option_index], `${Math.round(2 / (1 / 12 + 1 / 15 + 1 / 20))} days`);
  // ID 29: (12*18 - 12*6) / 16 = 9 days
  assert.equal(byId.get(29).options[byId.get(29).correct_option_index], `${(12 * 18 - 12 * 6) / 16} days`);
  // ID 5: 150 / (54 * 5 / 18) = 10 seconds
  assert.equal(byId.get(5).options[byId.get(5).correct_option_index], `${150 / ((54 * 5) / 18)} seconds`);
  // ID 30: ((220 + 280) / 25) * 18 / 5 = 72 km/hr
  assert.equal(byId.get(30).options[byId.get(30).correct_option_index], `${(((220 + 280) / 25) * 18) / 5} km/hr`);
  // ID 31: (140 + 160) / ((42 + 48) * 5 / 18) = 12 seconds
  assert.equal(byId.get(31).options[byId.get(31).correct_option_index], `${(140 + 160) / (((42 + 48) * 5) / 18)} seconds`);
  // ID 32: (180 + 120) / ((72 - 54) * 5 / 18) = 60 seconds
  assert.equal(byId.get(32).options[byId.get(32).correct_option_index], `${(180 + 120) / (((72 - 54) * 5) / 18)} seconds`);
  // ID 33: 25 / 125 * 100 = 20%
  assert.equal(byId.get(33).options[byId.get(33).correct_option_index], `${(25 / 125) * 100}%`);
  // ID 34: 30 / 0.05 = 600
  assert.equal(byId.get(34).options[byId.get(34).correct_option_index], `${Math.round(30 / (0.4 - 0.35))}`);
  // ID 35: 10000 * 1.1 * 0.9 = 9,900
  assert.equal(byId.get(35).options[byId.get(35).correct_option_index], '9,900');
  // ID 36: (1.2 * 1.1 - 1) * 100 = 32%
  assert.equal(byId.get(36).options[byId.get(36).correct_option_index], `${Math.round((1.2 * 1.1 - 1) * 100)}%`);
  // ID 8: 79 * 2 + 1 = 159
  assert.equal(byId.get(8).options[byId.get(8).correct_option_index], `${79 * 2 + 1}`);
  // ID 11: 30 + 12 = 42
  assert.equal(byId.get(11).options[byId.get(11).correct_option_index], `${30 + 12}`);
  // ID 40: 74 * 2 + 5 = 153
  assert.equal(byId.get(40).options[byId.get(40).correct_option_index], `${74 * 2 + 5}`);
  // ID 41: 106 * 2 + 5 = 217
  assert.equal(byId.get(41).options[byId.get(41).correct_option_index], `${106 * 2 + 5}`);
});
