const { readDb, writeDb } = require('../db');
const { runCodeAgainstTests } = require('../runner');
const { getTodayStr, parseBody, parseOptions, sendJson } = require('../utils');

function formatQuestion(q) {
  const testCases = parseOptions(q.test_cases);
  return {
    ...q,
    options: parseOptions(q.options),
    test_cases: testCases.filter((tc) => !tc.hidden),
    totalTestCases: testCases.length,
  };
}

function registerQuestionRoutes(router) {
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
    const body = await parseBody(req);
    const { questionId, submittedCode, selectedOptionIndex, language } = body;

    const db = readDb();
    const today = getTodayStr();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const question = db.questions.find((q) => q.id === parseInt(questionId, 10));
    if (!question) return sendJson(res, 404, { error: 'Question not found' });

    let isCorrect = false;
    let executionLogs = [];
    let testResults = [];
    let compileError = null;
    let totalRuntimeMs = 0;

    if (question.category === 'DSA') {
      const testCases = parseOptions(question.test_cases);
      const dsaResult = await runCodeAgainstTests(language || 'javascript', submittedCode, testCases);
      isCorrect = dsaResult.isCorrect;
      executionLogs = dsaResult.logs;
      testResults = dsaResult.results;
      compileError = dsaResult.compileError;
      totalRuntimeMs = dsaResult.totalRuntimeMs;
    } else {
      const userChoiceIndex = parseInt(selectedOptionIndex, 10);
      const correctChoiceIndex = parseInt(question.correct_option_index, 10);

      if (!Number.isNaN(userChoiceIndex) && userChoiceIndex === correctChoiceIndex) {
        isCorrect = true;
        executionLogs.push('Correct answer selected.');
      } else {
        const opts = parseOptions(question.options);
        const chosenText = opts[userChoiceIndex] || `Option ${userChoiceIndex + 1}`;
        const correctText = opts[correctChoiceIndex] || `Option ${correctChoiceIndex + 1}`;
        executionLogs.push(`Incorrect. Selected "${chosenText}", expected "${correctText}".`);
      }
    }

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

      if (question.category === 'DSA') {
        goal.completed_dsa_count += 1;
      } else {
        goal.completed_aptitude_count += 1;
      }

      const wasCompleted = Boolean(goal.is_completed);
      const isNowCompleted =
        goal.completed_dsa_count >= goal.target_dsa_count &&
        goal.completed_aptitude_count >= goal.target_aptitude_count;

      goal.is_completed = isNowCompleted ? 1 : 0;

      if (!wasCompleted && isNowCompleted) {
        user.current_streak += 1;
        user.best_streak = Math.max(user.best_streak, user.current_streak);
        user.last_completed_date = today;
        streakIncremented = true;
      }

      if (!db.submissions) db.submissions = [];
      db.submissions.push({
        id: db.submissions.length + 1,
        user_id: user.id,
        question_id: question.id,
        submitted_code: submittedCode || null,
        selected_option_index: selectedOptionIndex !== undefined ? selectedOptionIndex : null,
        is_correct: 1,
        execution_time_ms: totalRuntimeMs,
        score_earned: question.points,
        solved_date: today,
        created_at: new Date().toISOString(),
      });

      writeDb(db);
    }

    const userSubmissions = (db.submissions || []).filter((s) => s.user_id === user.id && s.is_correct === 1);
    const totalScore = userSubmissions.reduce((sum, s) => sum + (s.score_earned || 0), 0);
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
        scoreEarned: isCorrect ? question.points || 10 : 0,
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
