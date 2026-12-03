const { readDb, writeDb } = require('../db');
const { getTodayStr, parseBody, sendJson } = require('../utils');

function registerGoalRoutes(router) {
  router.post('/api/goals/update', async (req, res) => {
    const body = await parseBody(req);
    const { targetDsa, targetAptitude } = body;

    if (
      targetDsa === undefined ||
      targetAptitude === undefined ||
      Number(targetDsa) < 0 ||
      Number(targetAptitude) < 0
    ) {
      return sendJson(res, 400, { error: 'Invalid target numbers provided' });
    }

    const db = readDb();
    const today = getTodayStr();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    let goal = db.daily_goals.find((g) => g.user_id === user.id && g.date === today);
    const parsedDsa = parseInt(targetDsa, 10);
    const parsedApt = parseInt(targetAptitude, 10);

    if (goal) {
      goal.target_dsa_count = parsedDsa;
      goal.target_aptitude_count = parsedApt;
      goal.is_completed =
        goal.completed_dsa_count >= goal.target_dsa_count &&
        goal.completed_aptitude_count >= goal.target_aptitude_count
          ? 1
          : 0;
    } else {
      goal = {
        id: db.daily_goals.length + 1,
        user_id: user.id,
        date: today,
        target_dsa_count: parsedDsa,
        target_aptitude_count: parsedApt,
        completed_dsa_count: 0,
        completed_aptitude_count: 0,
        is_completed: 0,
      };
      db.daily_goals.push(goal);
    }

    writeDb(db);
    return sendJson(res, 200, { success: true, message: 'Daily target updated.', goal });
  });
}

module.exports = { registerGoalRoutes };
