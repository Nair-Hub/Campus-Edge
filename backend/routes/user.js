const { sendJson } = require('../utils');

function registerUserRoutes(router, pool) {
  router.get('/api/user/profile', async (req, res) => {
    const result = await pool.query('SELECT * FROM users ORDER BY id ASC LIMIT 1');
    const user = result.rows[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });
    return sendJson(res, 200, { success: true, data: user });
  });
}

module.exports = { registerUserRoutes };
