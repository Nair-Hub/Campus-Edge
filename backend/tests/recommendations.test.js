const test = require('node:test');
const assert = require('node:assert/strict');
const { buildRecommendations, computeAnalytics } = require('../recommendations');

const sampleQuestions = [
  { id: 1, title: 'Q1', category: 'DSA', sub_topic: 'Arrays', company_tags: 'Amazon, Google' },
  { id: 2, title: 'Q2', category: 'DSA', sub_topic: 'Sliding Window', company_tags: 'Meta' },
  { id: 3, title: 'Q3', category: 'DSA', sub_topic: 'Sliding Window', company_tags: 'Flipkart' },
  { id: 4, title: 'Q4', category: 'APTITUDE', sub_topic: 'Probability', company_tags: 'TCS, Infosys' },
];

test('Recommendations prioritize weakest sub-topics first, then target company matches', () => {
  const submissions = [
    { question_id: 2, is_correct: false },
    { question_id: 2, is_correct: false },
    { question_id: 1, is_correct: true },
  ];

  const recs = buildRecommendations({
    questions: sampleQuestions,
    submissions,
    targetCompaniesStr: 'TCS, Google',
    limit: 3,
  });

  // Weakest sub-topic is Sliding Window (0% accuracy across 2 attempts), so Q2 and Q3 come first
  assert.equal(recs[0].question.id, 2);
  assert.match(recs[0].recommendation_reason, /Weak sub-topic: Sliding Window \(0% accuracy/);
  assert.equal(recs[1].question.id, 3);
  // Next is unsolved question matching target company (TCS -> Q4)
  assert.equal(recs[2].question.id, 4);
  assert.match(recs[2].recommendation_reason, /Matches target company: TCS/);
});

test('Company readiness computes solved tagged / total tagged accurately', () => {
  const submissions = [
    { question_id: 1, is_correct: true },
    { question_id: 4, is_correct: false },
  ];

  const { companyReadiness } = computeAnalytics({
    questions: sampleQuestions,
    submissions,
    targetCompaniesStr: 'Amazon, TCS, Microsoft',
  });

  assert.deepEqual(companyReadiness, [
    { company: 'Amazon', solved: 1, total: 1, readinessPct: 100 },
    { company: 'TCS', solved: 0, total: 1, readinessPct: 0 },
    { company: 'Microsoft', solved: 0, total: 0, readinessPct: 0 },
  ]);
});
