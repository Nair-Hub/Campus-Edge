const { runCodeAgainstTests } = require('../runner');
const { evaluateGoalAndStreak } = require('../streak');
const { buildRecommendations } = require('../recommendations');
const { HttpError, getTodayStr, parseBody, parseOptions, sendJson } = require('../utils');

const ALLOWED_LANGUAGES = new Set(['python', 'javascript', 'java', 'cpp', 'c']);
const MAX_CODE_BYTES = 64 * 1024;

function formatQuestion(q, solvedIds = new Set()) {
  const testCases = parseOptions(q.test_cases);
  return {
    ...q,
    options: parseOptions(q.options),
    test_cases: testCases.filter((tc) => !tc.hidden),
    totalTestCases: testCases.length,
    isSolved: solvedIds.has(q.id),
  };
}

function registerQuestionRoutes(router, pool, { solveRateLimiter } = {}) {
  router.get('/api/questions/recommendations', async (req, res) => {
    const userRes = await pool.query('SELECT * FROM users ORDER BY id ASC LIMIT 1');
    const user = userRes.rows[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const [questionsRes, submissionsRes] = await Promise.all([
      pool.query('SELECT * FROM questions ORDER BY id ASC'),
      pool.query('SELECT question_id, is_correct FROM submissions WHERE user_id = $1', [user.id]),
    ]);

    const solvedIds = new Set(
      submissionsRes.rows.filter((r) => Boolean(r.is_correct)).map((r) => r.question_id)
    );

    const recs = buildRecommendations({
      questions: questionsRes.rows,
      submissions: submissionsRes.rows,
      targetCompaniesStr: user.target_companies,
      limit: 5,
    });

    const result = recs.map((r) => ({
      recommendation_reason: r.recommendation_reason,
      is_completed: r.is_completed,
      ...formatQuestion(r.question, solvedIds),
    }));

    return sendJson(res, 200, { success: true, data: result });
  });

  router.get('/api/questions', async (req, res, { query }) => {
    const userRes = await pool.query('SELECT id FROM users ORDER BY id ASC LIMIT 1');
    const userId = userRes.rows[0]?.id;

    const solvedIds = new Set();
    if (userId) {
      const solvedRes = await pool.query(
        'SELECT DISTINCT question_id FROM submissions WHERE user_id = $1 AND is_correct = TRUE',
        [userId]
      );
      for (const row of solvedRes.rows) solvedIds.add(row.question_id);
    }

    const conditions = [];
    const params = [];

    if (query.category && query.category !== 'ALL') {
      params.push(query.category);
      conditions.push(`category = $${params.length}`);
    }
    if (query.difficulty && query.difficulty !== 'ALL') {
      params.push(query.difficulty);
      conditions.push(`difficulty = $${params.length}`);
    }
    if (query.search && query.search !== 'undefined' && query.search.trim() !== '') {
      params.push(`%${query.search.trim().toLowerCase()}%`);
      const idx = params.length;
      conditions.push(
        `(LOWER(title) LIKE $${idx} OR LOWER(sub_topic) LIKE $${idx} OR LOWER(company_tags) LIKE $${idx})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const qRes = await pool.query(`SELECT * FROM questions ${whereClause} ORDER BY id ASC`, params);
    const formatted = qRes.rows.map((q) => formatQuestion(q, solvedIds));

    return sendJson(res, 200, { success: true, data: formatted });
  });

  router.post('/api/questions/solve', async (req, res) => {
    if (solveRateLimiter) {
      const rate = solveRateLimiter.check(req);
      if (!rate.allowed) {
        return sendJson(
          res,
          429,
          { error: 'Too many submissions. Please wait before trying again.' },
          { 'Retry-After': String(rate.retryAfterSec) }
        );
      }
    }

    const body = await parseBody(req);
    const questionId = Number(body.questionId);
    if (!Number.isInteger(questionId) || questionId <= 0) {
      throw new HttpError(400, 'questionId must be a positive integer');
    }

    const today = getTodayStr();
    const userRes = await pool.query('SELECT * FROM users ORDER BY id ASC LIMIT 1');
    const user = userRes.rows[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const qRes = await pool.query('SELECT * FROM questions WHERE id = $1', [questionId]);
    const question = qRes.rows[0];
    if (!question) return sendJson(res, 404, { error: 'Question not found' });

    let isCorrect = false;
    let executionLogs = [];
    let testResults = [];
    let compileError = null;
    let totalRuntimeMs = 0;
    let languageUsed = null;

    if (question.category === 'DSA') {
      const language = typeof body.language === 'string' ? body.language.toLowerCase() : '';
      if (!ALLOWED_LANGUAGES.has(language)) {
        throw new HttpError(400, 'language must be one of: python, javascript, java, cpp, c');
      }
      if (typeof body.submittedCode !== 'string' || body.submittedCode.trim() === '') {
        throw new HttpError(400, 'submittedCode must be a non-empty string');
      }
      if (Buffer.byteLength(body.submittedCode, 'utf-8') > MAX_CODE_BYTES) {
        throw new HttpError(400, 'submittedCode exceeds 64 KB limit');
      }

      languageUsed = language;
      const testCases = parseOptions(question.test_cases);
      const dsaResult = await runCodeAgainstTests(language, body.submittedCode, testCases);
      isCorrect = dsaResult.isCorrect;
      executionLogs = dsaResult.logs;
      testResults = dsaResult.results;
      compileError = dsaResult.compileError;
      totalRuntimeMs = dsaResult.totalRuntimeMs;
    } else {
      const opts = parseOptions(question.options);
      const userChoiceIndex = Number(body.selectedOptionIndex);
      if (
        !Number.isInteger(userChoiceIndex) ||
        userChoiceIndex < 0 ||
        userChoiceIndex >= opts.length
      ) {
        throw new HttpError(400, 'selectedOptionIndex must be a valid option index');
      }

      const correctChoiceIndex = parseInt(question.correct_option_index, 10);
      if (userChoiceIndex === correctChoiceIndex) {
        isCorrect = true;
        executionLogs.push('Correct answer selected.');
      } else {
        const chosenText = opts[userChoiceIndex] || `Option ${userChoiceIndex + 1}`;
        const correctText = opts[correctChoiceIndex] || `Option ${correctChoiceIndex + 1}`;
        executionLogs.push(`Incorrect. Selected "${chosenText}", expected "${correctText}".`);
      }
    }

    const priorEverRes = await pool.query(
      'SELECT 1 FROM submissions WHERE user_id = $1 AND question_id = $2 AND is_correct = TRUE LIMIT 1',
      [user.id, question.id]
    );
    const alreadySolvedEver = priorEverRes.rows.length > 0;

    const priorTodayRes = await pool.query(
      'SELECT 1 FROM submissions WHERE user_id = $1 AND question_id = $2 AND is_correct = TRUE AND solved_date = $3 LIMIT 1',
      [user.id, question.id, today]
    );
    const alreadySolvedToday = priorTodayRes.rows.length > 0;

    const scoreEarned = isCorrect && !alreadySolvedEver ? question.points || 10 : 0;

    await pool.query(
      `INSERT INTO submissions (
        user_id, question_id, language, submitted_code, selected_option_index,
        is_correct, execution_time_ms, score_earned, solved_date
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        user.id,
        question.id,
        languageUsed,
        typeof body.submittedCode === 'string' ? body.submittedCode : null,
        body.selectedOptionIndex !== undefined && body.selectedOptionIndex !== null
          ? Number(body.selectedOptionIndex)
          : null,
        isCorrect,
        totalRuntimeMs,
        scoreEarned,
        today,
      ]
    );

    let streakIncremented = false;

    if (isCorrect) {
      const goalInsert = await pool.query(
        `INSERT INTO daily_goals (user_id, date, target_dsa_count, target_aptitude_count)
         VALUES ($1, $2, 2, 5)
         ON CONFLICT (user_id, date) DO NOTHING`,
        [user.id, today]
      );
      void goalInsert;

      if (!alreadySolvedToday) {
        const col =
          question.category === 'DSA' ? 'completed_dsa_count' : 'completed_aptitude_count';
        await pool.query(
          `UPDATE daily_goals SET ${col} = ${col} + 1 WHERE user_id = $1 AND date = $2`,
          [user.id, today]
        );
      }

      const goalRes = await pool.query(
        'SELECT * FROM daily_goals WHERE user_id = $1 AND date = $2',
        [user.id, today]
      );
      const goal = goalRes.rows[0];
      const streakResult = evaluateGoalAndStreak({ user, goal, todayStr: today });

      await pool.query('UPDATE daily_goals SET is_completed = $1 WHERE id = $2', [
        streakResult.isGoalCompleted,
        goal.id,
      ]);
      await pool.query(
        'UPDATE users SET current_streak = $1, best_streak = $2, last_completed_date = $3 WHERE id = $4',
        [
          streakResult.currentStreak,
          streakResult.bestStreak,
          streakResult.lastCompletedDate,
          user.id,
        ]
      );
      user.current_streak = streakResult.currentStreak;
      streakIncremented = streakResult.streakIncremented;
    }

    const scoreRes = await pool.query(
      'SELECT COALESCE(SUM(score_earned), 0)::int AS total_score FROM submissions WHERE user_id = $1 AND is_correct = TRUE',
      [user.id]
    );
    const todayGoalRes = await pool.query(
      'SELECT * FROM daily_goals WHERE user_id = $1 AND date = $2',
      [user.id, today]
    );
    const todayGoal = todayGoalRes.rows[0];

    return sendJson(res, 200, {
      success: true,
      data: {
        isCorrect,
        compileError,
        results: testResults,
        totalRuntimeMs,
        logs: executionLogs,
        explanation: question.solution_explanation,
        streakIncremented,
        currentStreak: user.current_streak,
        scoreEarned,
        totalScore: scoreRes.rows[0].total_score,
        dailyGoalStatus: {
          completedDsa: todayGoal?.completed_dsa_count || 0,
          targetDsa: todayGoal?.target_dsa_count || 2,
          completedAptitude: todayGoal?.completed_aptitude_count || 0,
          targetAptitude: todayGoal?.target_aptitude_count || 5,
          isGoalAchieved: Boolean(todayGoal?.is_completed),
        },
      },
    });
  });
}

module.exports = { registerQuestionRoutes };
