const { readDb, writeDb } = require('../db');
const { evaluateGoalAndStreak } = require('../streak');
const { HttpError, getTodayStr, parseBody, sendJson } = require('../utils');

function registerGoalRoutes(router) {
  router.post('/api/goals/update', async (req, res) => {
    const body = await parseBody(req);
    const targetDsa = Number(body.targetDsa);
    const targetAptitude = Number(body.targetAptitude);

    if (
      !Number.isInteger(targetDsa) ||
      !Number.isInteger(targetAptitude) ||
      targetDsa < 1 ||
      targetDsa > 20 ||
      targetAptitude < 1 ||
      targetAptitude > 50
    ) {
      throw new HttpError(
        400,
        'targetDsa must be an integer between 1 and 20, and targetAptitude between 1 and 50'
      );
    }

    const db = readDb();
    const today = getTodayStr();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    let goal = db.daily_goals.find((g) => g.user_id === user.id && g.date === today);

    if (goal) {
      goal.target_dsa_count = targetDsa;
      goal.target_aptitude_count = targetAptitude;
    } else {
      goal = {
        id: db.daily_goals.length + 1,
        user_id: user.id,
        date: today,
        target_dsa_count: targetDsa,
        target_aptitude_count: targetAptitude,
        completed_dsa_count: 0,
        completed_aptitude_count: 0,
        is_completed: 0,
      };
      db.daily_goals.push(goal);
    }

    const streakResult = evaluateGoalAndStreak({ user, goal, todayStr: today });
    goal.is_completed = streakResult.isGoalCompleted ? 1 : 0;
    user.current_streak = streakResult.currentStreak;
    user.best_streak = streakResult.bestStreak;
    user.last_completed_date = streakResult.lastCompletedDate;

    writeDb(db);
    return sendJson(res, 200, { success: true, message: 'Daily target updated.', goal });
  });
}

module.exports = { registerGoalRoutes };
