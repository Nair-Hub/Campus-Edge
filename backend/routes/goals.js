const { evaluateGoalAndStreak } = require('../streak');
const { HttpError, getTodayStr, parseBody, sendJson } = require('../utils');

function registerGoalRoutes(router, pool) {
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

    const today = getTodayStr();
    const userRes = await pool.query('SELECT * FROM users ORDER BY id ASC LIMIT 1');
    const user = userRes.rows[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const goalRes = await pool.query(
      `INSERT INTO daily_goals (user_id, date, target_dsa_count, target_aptitude_count)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, date) DO UPDATE SET
         target_dsa_count = EXCLUDED.target_dsa_count,
         target_aptitude_count = EXCLUDED.target_aptitude_count
       RETURNING *`,
      [user.id, today, targetDsa, targetAptitude]
    );
    const goal = goalRes.rows[0];

    const streakResult = evaluateGoalAndStreak({ user, goal, todayStr: today });
    const updatedGoalRes = await pool.query(
      'UPDATE daily_goals SET is_completed = $1 WHERE id = $2 RETURNING *',
      [streakResult.isGoalCompleted, goal.id]
    );
    await pool.query(
      'UPDATE users SET current_streak = $1, best_streak = $2, last_completed_date = $3 WHERE id = $4',
      [
        streakResult.currentStreak,
        streakResult.bestStreak,
        streakResult.lastCompletedDate,
        user.id,
      ]
    );

    return sendJson(res, 200, {
      success: true,
      message: 'Daily target updated.',
      goal: updatedGoalRes.rows[0],
    });
  });
}

module.exports = { registerGoalRoutes };
