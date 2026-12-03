const { readDb, writeDb } = require('../db');
const { runCodeAgainstTests } = require('../runner');
const { evaluateGoalAndStreak } = require('../streak');
const { HttpError, getTodayStr, parseBody, parseOptions, sendJson } = require('../utils');

const ALLOWED_LANGUAGES = new Set(['python', 'javascript', 'java', 'cpp', 'c']);
const MAX_CODE_BYTES = 64 * 1024;

function formatQuestion(q) {
  const testCases = parseOptions(q.test_cases);
  return {
    ...q,
    options: parseOptions(q.options),
    test_cases: testCases.filter((tc) => !tc.hidden),
    totalTestCases: testCases.length,
  };
}

function registerQuestionRoutes(router, { solveRateLimiter } = {}) {
  router.get('/api/questions/recommendations', async (req, res) => {
    const db = readDb();
    const today = getTodayStr();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const recs = (db.ai_recommendations || []).filter(
      (r) => r.user_id === user.id && r.generated_date === today
    );

    const result = recs
      .map((r) => {
        const q = db.questions.find((item) => item.id === r.question_id);
        if (!q) return null;
        return {
          rec_id: r.id,
          recommendation_reason: r.recommendation_reason,
          is_completed: r.is_completed,
          ...formatQuestion(q),
        };
      })
      .filter(Boolean);

    return sendJson(res, 200, { success: true, data: result });
  });

  router.get('/api/questions', async (req, res, { query }) => {
    const db = readDb();
    const category = query.category;
    const difficulty = query.difficulty;
    const search =
      query.search && query.search !== 'undefined' ? query.search.toLowerCase() : '';

    let list = [...db.questions];

    if (category && category !== 'ALL') {
      list = list.filter((q) => q.category === category);
    }
    if (difficulty && difficulty !== 'ALL') {
      list = list.filter((q) => q.difficulty === difficulty);
    }
    if (search) {
      list = list.filter(
        (q) =>
          q.title.toLowerCase().includes(search) ||
          q.sub_topic.toLowerCase().includes(search) ||
          (q.company_tags || '').toLowerCase().includes(search)
      );
    }

    const formatted = list.map(formatQuestion);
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

    const db = readDb();
    const today = getTodayStr();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const question = db.questions.find((q) => q.id === questionId);
    if (!question) return sendJson(res, 404, { error: 'Question not found' });

    let isCorrect = false;
    let executionLogs = [];
    let testResults = [];
    let compileError = null;
    let totalRuntimeMs = 0;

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

    if (!db.submissions) db.submissions = [];
    const alreadySolvedEver = db.submissions.some(
      (s) => s.user_id === user.id && s.question_id === question.id && s.is_correct === 1
    );
    const alreadySolvedToday = db.submissions.some(
      (s) =>
        s.user_id === user.id &&
        s.question_id === question.id &&
        s.is_correct === 1 &&
        s.solved_date === today
    );

    const scoreEarned = isCorrect && !alreadySolvedEver ? question.points || 10 : 0;

    db.submissions.push({
      id: db.submissions.length + 1,
      user_id: user.id,
      question_id: question.id,
      submitted_code: typeof body.submittedCode === 'string' ? body.submittedCode : null,
      selected_option_index:
        body.selectedOptionIndex !== undefined && body.selectedOptionIndex !== null
          ? Number(body.selectedOptionIndex)
          : null,
      is_correct: isCorrect ? 1 : 0,
      execution_time_ms: totalRuntimeMs,
      score_earned: scoreEarned,
      solved_date: today,
      created_at: new Date().toISOString(),
    });

    let streakIncremented = false;

    if (isCorrect) {
      const rec = (db.ai_recommendations || []).find(
        (r) => r.user_id === user.id && r.question_id === question.id && r.generated_date === today
      );
      if (rec) rec.is_completed = 1;

      let goal = db.daily_goals.find((g) => g.user_id === user.id && g.date === today);
      if (!goal) {
        goal = {
          id: db.daily_goals.length + 1,
          user_id: user.id,
          date: today,
          target_dsa_count: 2,
          target_aptitude_count: 5,
          completed_dsa_count: 0,
          completed_aptitude_count: 0,
          is_completed: 0,
        };
        db.daily_goals.push(goal);
      }

      if (!alreadySolvedToday) {
        if (question.category === 'DSA') {
          goal.completed_dsa_count += 1;
        } else {
          goal.completed_aptitude_count += 1;
        }
      }

      const streakResult = evaluateGoalAndStreak({ user, goal, todayStr: today });
      goal.is_completed = streakResult.isGoalCompleted ? 1 : 0;
      user.current_streak = streakResult.currentStreak;
      user.best_streak = streakResult.bestStreak;
      user.last_completed_date = streakResult.lastCompletedDate;
      streakIncremented = streakResult.streakIncremented;
    }

    writeDb(db);

    const userCorrectSubs = db.submissions.filter(
      (s) => s.user_id === user.id && s.is_correct === 1
    );
    const totalScore = userCorrectSubs.reduce((sum, s) => sum + (s.score_earned || 0), 0);
    const todayGoal = db.daily_goals.find((g) => g.user_id === user.id && g.date === today);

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
        totalScore,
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
