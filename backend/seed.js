const { loadDotEnv } = require('./config');
const { createPool, runMigrations } = require('./db');
const { getTodayStr } = require('./utils');
const { DSA_PROBLEMS } = require('./problems/dsaProblems');

const APTITUDE_AND_REASONING_QUESTIONS = [
  {
    id: 4,
    title: 'Profit & Loss Calculation',
    category: 'APTITUDE',
    sub_topic: 'Profit & Loss',
    difficulty: 'Easy',
    description:
      'A trader buys an article for Rs. 800 and sells it for Rs. 960. Find the profit percentage earned by the trader.',
    options: ['15%', '18%', '20%', '25%'],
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
    options: ['8 seconds', '10 seconds', '12 seconds', '15 seconds'],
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
    options: ['6.5 days', '7.5 days', '8 days', '9.5 days'],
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
    options: [
      'Only conclusion I follows',
      'Only conclusion II follows',
      'Both I and II follow',
      'Neither follows',
    ],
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
    options: ['119', '149', '159', '169'],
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
    options: ['1/13', '2/13', '3/13', '4/13'],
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
    options: ['40', '42', '44', '48'],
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

async function seed(pool) {
  await pool.query(
    `INSERT INTO users (username, full_name, email, target_role, target_companies)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (username) DO NOTHING`,
    [
      'student',
      'CampusEdge Learner',
      'learner@campusedge.local',
      'Software Development Engineer',
      'Google, Amazon, Microsoft, TCS, Infosys',
    ]
  );

  const userRes = await pool.query('SELECT id FROM users ORDER BY id ASC LIMIT 1');
  const userId = userRes.rows[0].id;
  const today = getTodayStr();

  await pool.query(
    `INSERT INTO daily_goals (user_id, date, target_dsa_count, target_aptitude_count)
     VALUES ($1, $2, 2, 5)
     ON CONFLICT (user_id, date) DO NOTHING`,
    [userId, today]
  );

  for (const q of ALL_QUESTIONS) {
    await pool.query(
      `INSERT INTO questions (
        id, title, category, sub_topic, difficulty, description,
        starter_code_py, starter_code_js, starter_code_java, starter_code_cpp, starter_code_c,
        test_cases, options, correct_option_index, solution_explanation, company_tags, points
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb, $13::jsonb, $14, $15, $16, $17)
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        category = EXCLUDED.category,
        sub_topic = EXCLUDED.sub_topic,
        difficulty = EXCLUDED.difficulty,
        description = EXCLUDED.description,
        starter_code_py = EXCLUDED.starter_code_py,
        starter_code_js = EXCLUDED.starter_code_js,
        starter_code_java = EXCLUDED.starter_code_java,
        starter_code_cpp = EXCLUDED.starter_code_cpp,
        starter_code_c = EXCLUDED.starter_code_c,
        test_cases = EXCLUDED.test_cases,
        options = EXCLUDED.options,
        correct_option_index = EXCLUDED.correct_option_index,
        solution_explanation = EXCLUDED.solution_explanation,
        company_tags = EXCLUDED.company_tags,
        points = EXCLUDED.points`,
      [
        q.id,
        q.title,
        q.category,
        q.sub_topic,
        q.difficulty,
        q.description,
        q.starter_code_py,
        q.starter_code_js,
        q.starter_code_java,
        q.starter_code_cpp,
        q.starter_code_c,
        q.test_cases ? JSON.stringify(q.test_cases) : null,
        q.options ? JSON.stringify(q.options) : null,
        q.correct_option_index,
        q.solution_explanation,
        q.company_tags || '',
        q.points || 10,
      ]
    );
  }

  await pool.query(
    `SELECT setval(pg_get_serial_sequence('questions', 'id'), COALESCE((SELECT MAX(id) FROM questions), 1))`
  );
}

if (require.main === module) {
  loadDotEnv();
  const pool = createPool(process.env.DATABASE_URL);
  runMigrations(pool)
    .then(() => seed(pool))
    .then(() => pool.end())
    .then(() => {
      process.stdout.write('Database migration and seed complete.\n');
      process.exit(0);
    })
    .catch((err) => {
      process.stderr.write(`Seed failed: ${err.message}\n`);
      pool.end().catch(() => {});
      process.exit(1);
    });
}

module.exports = { seed, ALL_QUESTIONS };
