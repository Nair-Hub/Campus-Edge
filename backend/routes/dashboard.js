const { readDb, writeDb } = require('../db');
const { getEffectiveStreak } = require('../streak');
const { getTodayStr, sendJson } = require('../utils');

function registerDashboardRoutes(router) {
  router.get('/api/dashboard/stats', async (req, res) => {
    const db = readDb();
    const today = getTodayStr();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const effectiveStreak = getEffectiveStreak(user, today);
    if (effectiveStreak !== user.current_streak) {
      user.current_streak = effectiveStreak;
      writeDb(db);
    }

    let goal = db.daily_goals.find((g) => g.user_id === user.id && g.date === today);

    if (!goal) {
      const prev = db.daily_goals[db.daily_goals.length - 1];
      goal = {
        id: db.daily_goals.length + 1,
        user_id: user.id,
        date: today,
        target_dsa_count: prev ? prev.target_dsa_count : 2,
        target_aptitude_count: prev ? prev.target_aptitude_count : 5,
        completed_dsa_count: 0,
        completed_aptitude_count: 0,
        is_completed: 0,
      };
      db.daily_goals.push(goal);
      writeDb(db);
    }

    const dsaProgress =
      goal.target_dsa_count > 0
        ? Math.min(100, Math.round((goal.completed_dsa_count / goal.target_dsa_count) * 100))
        : 100;
    const aptProgress =
      goal.target_aptitude_count > 0
        ? Math.min(100, Math.round((goal.completed_aptitude_count / goal.target_aptitude_count) * 100))
        : 100;
    const totalTarget = goal.target_dsa_count + goal.target_aptitude_count;
    const totalCompleted = goal.completed_dsa_count + goal.completed_aptitude_count;
    const overallProgress =
      totalTarget > 0 ? Math.min(100, Math.round((totalCompleted / totalTarget) * 100)) : 0;

    const history = db.daily_goals.filter((g) => g.user_id === user.id).slice(-14);
    const userSubmissions = (db.submissions || []).filter(
      (s) => s.user_id === user.id && s.is_correct === 1
    );
    const solvedIds = new Set(userSubmissions.map((s) => s.question_id));
    const totalScore = userSubmissions.reduce((sum, s) => sum + (s.score_earned || 0), 0);

    return sendJson(res, 200, {
      success: true,
      data: {
        user: {
          id: user.id,
          username: user.username,
          fullName: user.full_name,
          targetRole: user.target_role,
          targetCompanies: user.target_companies,
          currentStreak: effectiveStreak,
          bestStreak: user.best_streak,
          lastCompletedDate: user.last_completed_date,
          totalScore,
          solvedCount: solvedIds.size,
        },
        todayGoal: {
          date: goal.date,
          targetDsa: goal.target_dsa_count,
          targetAptitude: goal.target_aptitude_count,
          completedDsa: goal.completed_dsa_count,
          completedAptitude: goal.completed_aptitude_count,
          isCompleted: Boolean(goal.is_completed),
          dsaProgress,
          aptProgress,
          overallProgress,
        },
        history,
      },
    });
  });

  router.post('/api/streak/reset', async (req, res) => {
    const db = readDb();
    const today = getTodayStr();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    user.current_streak = 0;
    user.best_streak = 0;
    user.last_completed_date = null;

    const goal = db.daily_goals.find((g) => g.user_id === user.id && g.date === today);
    if (goal) {
      goal.completed_dsa_count = 0;
      goal.completed_aptitude_count = 0;
      goal.target_dsa_count = 2;
      goal.target_aptitude_count = 5;
      goal.is_completed = 0;
    }

    db.submissions = [];
    if (db.ai_recommendations) {
      db.ai_recommendations.forEach((r) => {
        r.is_completed = 0;
      });
    }
    writeDb(db);

    return sendJson(res, 200, { success: true, message: 'Streak reset to 0 days.' });
  });
}

module.exports = { registerDashboardRoutes };
