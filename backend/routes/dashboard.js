const { getEffectiveStreak } = require('../streak');
const { computeAnalytics } = require('../recommendations');
const { getTodayStr, sendJson } = require('../utils');

function registerDashboardRoutes(router, pool) {
  router.get('/api/dashboard/stats', async (req, res) => {
    const today = getTodayStr();
    const userRes = await pool.query('SELECT * FROM users ORDER BY id ASC LIMIT 1');
    const user = userRes.rows[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const effectiveStreak = getEffectiveStreak(user, today);
    if (effectiveStreak !== user.current_streak) {
      await pool.query('UPDATE users SET current_streak = $1 WHERE id = $2', [
        effectiveStreak,
        user.id,
      ]);
      user.current_streak = effectiveStreak;
    }

    let goalRes = await pool.query(
      'SELECT * FROM daily_goals WHERE user_id = $1 AND date = $2',
      [user.id, today]
    );
    let goal = goalRes.rows[0];

    if (!goal) {
      const prevRes = await pool.query(
        'SELECT target_dsa_count, target_aptitude_count FROM daily_goals WHERE user_id = $1 ORDER BY date DESC LIMIT 1',
        [user.id]
      );
      const prev = prevRes.rows[0];
      const targetDsa = prev ? prev.target_dsa_count : 2;
      const targetApt = prev ? prev.target_aptitude_count : 5;

      const inserted = await pool.query(
        `INSERT INTO daily_goals (user_id, date, target_dsa_count, target_aptitude_count)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [user.id, today, targetDsa, targetApt]
      );
      goal = inserted.rows[0];
    }

    const dsaProgress =
      goal.target_dsa_count > 0
        ? Math.min(100, Math.round((goal.completed_dsa_count / goal.target_dsa_count) * 100))
        : 100;
    const aptProgress =
      goal.target_aptitude_count > 0
        ? Math.min(
            100,
            Math.round((goal.completed_aptitude_count / goal.target_aptitude_count) * 100)
          )
        : 100;
    const totalTarget = goal.target_dsa_count + goal.target_aptitude_count;
    const totalCompleted = goal.completed_dsa_count + goal.completed_aptitude_count;
    const overallProgress =
      totalTarget > 0 ? Math.min(100, Math.round((totalCompleted / totalTarget) * 100)) : 0;

    const historyRes = await pool.query(
      `SELECT * FROM (
         SELECT * FROM daily_goals WHERE user_id = $1 ORDER BY date DESC LIMIT 14
       ) recent ORDER BY date ASC`,
      [user.id]
    );

    const scoreRes = await pool.query(
      `SELECT
         COALESCE(SUM(score_earned), 0)::int AS total_score,
         COUNT(DISTINCT question_id)::int AS solved_count
       FROM submissions
       WHERE user_id = $1 AND is_correct = TRUE`,
      [user.id]
    );

    const [allQuestionsRes, allSubsRes] = await Promise.all([
      pool.query('SELECT id, category, sub_topic, company_tags FROM questions ORDER BY id ASC'),
      pool.query('SELECT question_id, is_correct FROM submissions WHERE user_id = $1', [user.id]),
    ]);
    const { topicStats, companyReadiness } = computeAnalytics({
      questions: allQuestionsRes.rows,
      submissions: allSubsRes.rows,
      targetCompaniesStr: user.target_companies,
    });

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
          totalScore: scoreRes.rows[0].total_score,
          solvedCount: scoreRes.rows[0].solved_count,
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
        history: historyRes.rows,
        topicStats,
        companyReadiness,
      },
    });
  });

  router.post('/api/streak/reset', async (req, res) => {
    const today = getTodayStr();
    const userRes = await pool.query('SELECT * FROM users ORDER BY id ASC LIMIT 1');
    const user = userRes.rows[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    await pool.query(
      'UPDATE users SET current_streak = 0, best_streak = 0, last_completed_date = NULL WHERE id = $1',
      [user.id]
    );
    await pool.query(
      `UPDATE daily_goals
       SET completed_dsa_count = 0, completed_aptitude_count = 0,
           target_dsa_count = 2, target_aptitude_count = 5, is_completed = FALSE
       WHERE user_id = $1 AND date = $2`,
      [user.id, today]
    );
    await pool.query('DELETE FROM submissions WHERE user_id = $1', [user.id]);

    return sendJson(res, 200, { success: true, message: 'Streak reset to 0 days.' });
  });
}

module.exports = { registerDashboardRoutes };
