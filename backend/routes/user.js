const { readDb } = require('../db');
const { sendJson } = require('../utils');

function registerUserRoutes(router) {
  router.get('/api/user/profile', async (req, res) => {
    const db = readDb();
    const user = db.users[0];
    if (!user) return sendJson(res, 404, { error: 'User not found' });
    return sendJson(res, 200, { success: true, data: user });
  });
}

module.exports = { registerUserRoutes };
