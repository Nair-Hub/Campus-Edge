const { loadDotEnv } = require('./config');
const { createPool, runMigrations } = require('./db');
const { getTodayStr } = require('./utils');
const { DSA_PROBLEMS } = require('./problems/dsaProblems');
const { APTITUDE_QUESTIONS } = require('./problems/aptitudeQuestions');

const ALL_QUESTIONS = [
  ...DSA_PROBLEMS.map((p) => ({
    ...p,
    options: null,
    correct_option_index: null,
    solution_explanation: null,
  })),
  ...APTITUDE_QUESTIONS.map((q) => ({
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
