const { readDb, writeDb, initDatabase } = require('./db');
const { getTodayStr } = require('./utils');
const { DSA_PROBLEMS } = require('./problems/dsaProblems');

const DEFAULT_USER = {
  id: 1,
  username: 'student',
  full_name: 'CampusEdge Learner',
  email: 'learner@campusedge.local',
  target_role: 'Software Development Engineer',
  target_companies: 'Google, Amazon, Microsoft, TCS, Infosys',
  current_streak: 0,
  best_streak: 0,
  last_completed_date: null,
  created_at: new Date().toISOString(),
};

const APTITUDE_AND_REASONING_QUESTIONS = [
  {
    id: 4,
    title: 'Profit & Loss Calculation',
    category: 'APTITUDE',
    sub_topic: 'Profit & Loss',
    difficulty: 'Easy',
    description:
      'A trader buys an article for Rs. 800 and sells it for Rs. 960. Find the profit percentage earned by the trader.',
    options: JSON.stringify(['15%', '18%', '20%', '25%']),
    correct_option_index: 2,
    solution_explanation:
      'Profit = Selling Price - Cost Price = 960 - 800 = 160.\nProfit % = (160 / 800) * 100 = 20%.',
    company_tags: 'TCS, Infosys, Wipro, Accenture',
    points: 10,
  },
  {
    id: 5,
    title: 'Time, Speed and Distance - Train Crossing',
    category: 'APTITUDE',
    sub_topic: 'Trains & Distance',
    difficulty: 'Medium',
    description:
      'A train 150 meters long is running at a speed of 54 km/hr. In how many seconds will it pass a telegraph post standing by the railway track?',
    options: JSON.stringify(['8 seconds', '10 seconds', '12 seconds', '15 seconds']),
    correct_option_index: 1,
    solution_explanation:
      'Speed = 54 * (5 / 18) = 15 m/s.\nTime = Distance / Speed = 150 / 15 = 10 seconds.',
    company_tags: 'Cognizant, TCS, IBM',
    points: 15,
  },
  {
    id: 6,
    title: 'Work & Time Ratio',
    category: 'APTITUDE',
    sub_topic: 'Time & Work',
    difficulty: 'Medium',
    description:
      'A can complete a work in 12 days. B is 60% more efficient than A. How many days will B alone take to finish the same work?',
    options: JSON.stringify(['6.5 days', '7.5 days', '8 days', '9.5 days']),
    correct_option_index: 1,
    solution_explanation:
      'Efficiency ratio A : B = 100 : 160 = 5 : 8.\nTime ratio A : B = 8 : 5.\nSince 8 units = 12 days, 1 unit = 1.5 days.\nB takes 5 * 1.5 = 7.5 days.',
    company_tags: 'Infosys, Deloitte, Capgemini',
    points: 15,
  },
  {
    id: 7,
    title: 'Logical Deduction - Syllogism',
    category: 'REASONING',
    sub_topic: 'Syllogisms',
    difficulty: 'Medium',
    description:
      'Statements:\n1. All cars are vehicles.\n2. Some vehicles are electric.\n\nConclusions:\nI. Some cars are electric.\nII. Some electric items are vehicles.\n\nWhich of the conclusions logically follow?',
    options: JSON.stringify([
      'Only conclusion I follows',
      'Only conclusion II follows',
      'Both I and II follow',
      'Neither follows',
    ]),
    correct_option_index: 1,
    solution_explanation:
      'From Statement 2 ("Some vehicles are electric"), conversion gives "Some electric items are vehicles" (Conclusion II).\nNo statement forces an overlap between cars and electric vehicles, so Conclusion I does not follow.',
    company_tags: 'TCS, Mindtree, LTI',
    points: 15,
  },
  {
    id: 8,
    title: 'Number Series - Multiply and Add',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Easy',
    description: 'Find the next number in the given sequence: 4, 9, 19, 39, 79, ?',
    options: JSON.stringify(['119', '149', '159', '169']),
    correct_option_index: 2,
    solution_explanation:
      'Each term is 2 * previous + 1:\n4*2+1=9, 9*2+1=19, 19*2+1=39, 39*2+1=79, 79*2+1 = 159.',
    company_tags: 'Amazon, Infosys, Tech Mahindra',
    points: 10,
  },
  {
    id: 10,
    title: 'Probability of Drawing Cards',
    category: 'APTITUDE',
    sub_topic: 'Probability',
    difficulty: 'Medium',
    description:
      'What is the probability of drawing a face card (Jack, Queen, or King) from a standard deck of 52 cards?',
    options: JSON.stringify(['1/13', '2/13', '3/13', '4/13']),
    correct_option_index: 2,
    solution_explanation:
      'A standard 52-card deck has 4 suits with 3 face cards each (4 * 3 = 12 face cards).\nProbability = 12 / 52 = 3/13.',
    company_tags: 'TCS, Wipro, Infosys',
    points: 10,
  },
  {
    id: 11,
    title: 'Number Series - Difference Pattern',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Easy',
    description: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
    options: JSON.stringify(['40', '42', '44', '48']),
    correct_option_index: 1,
    solution_explanation:
      'Consecutive differences are 4, 6, 8, 10 (increasing by 2).\nNext difference is 12, so 30 + 12 = 42.',
    company_tags: 'Cognizant, IBM, Accenture',
    points: 10,
  },
];

const ALL_QUESTIONS = [
  ...DSA_PROBLEMS.map((p) => ({
    ...p,
    test_cases: JSON.stringify(p.test_cases),
    options: null,
    correct_option_index: null,
    solution_explanation: null,
  })),
  ...APTITUDE_AND_REASONING_QUESTIONS.map((q) => ({
    ...q,
    starter_code_py: null,
    starter_code_js: null,
    starter_code_java: null,
    starter_code_cpp: null,
    starter_code_c: null,
    test_cases: null,
  })),
];

async function seed() {
  await initDatabase();
  const db = readDb();

  if (!Array.isArray(db.users) || db.users.length === 0) {
    db.users = [DEFAULT_USER];
  }

  const user = db.users[0];
  const today = getTodayStr();

  if (!Array.isArray(db.daily_goals)) db.daily_goals = [];
  const hasTodayGoal = db.daily_goals.some((g) => g.user_id === user.id && g.date === today);
  if (!hasTodayGoal) {
    db.daily_goals.push({
      id: db.daily_goals.length + 1,
      user_id: user.id,
      date: today,
      target_dsa_count: 2,
      target_aptitude_count: 5,
      completed_dsa_count: 0,
      completed_aptitude_count: 0,
      is_completed: 0,
    });
  }

  if (!Array.isArray(db.questions)) db.questions = [];
  for (const q of ALL_QUESTIONS) {
    const idx = db.questions.findIndex((existing) => existing.id === q.id);
    if (idx === -1) {
      db.questions.push(q);
    } else {
      db.questions[idx] = q;
    }
  }

  if (!Array.isArray(db.submissions)) db.submissions = [];
  if (!Array.isArray(db.ai_recommendations)) db.ai_recommendations = [];

  writeDb(db);
}

if (require.main === module) {
  seed()
    .then(() => process.exit(0))
    .catch((err) => {
      process.stderr.write(`Seed failed: ${err.message}\n`);
      process.exit(1);
    });
}

module.exports = { seed, ALL_QUESTIONS };
