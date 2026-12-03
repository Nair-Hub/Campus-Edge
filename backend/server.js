const http = require('http');
const { initDatabase } = require('./db');
const { seed } = require('./seed');
const { createRouter } = require('./router');
const { sendJson } = require('./utils');
const { registerUserRoutes } = require('./routes/user');
const { registerDashboardRoutes } = require('./routes/dashboard');
const { registerGoalRoutes } = require('./routes/goals');
const { registerQuestionRoutes } = require('./routes/questions');

const PORT = process.env.PORT || 5000;

const router = createRouter();
registerUserRoutes(router);
registerDashboardRoutes(router);
registerGoalRoutes(router);
registerQuestionRoutes(router);

const server = http.createServer(async (req, res) => {
  try {
    await router.handle(req, res);
  } catch (err) {
    const statusCode = err.message === 'Invalid JSON request body' ? 400 : 500;
    sendJson(res, statusCode, { error: err.message });
  }
});

async function start() {
  await initDatabase();
  await seed();
  server.listen(PORT, () => {
    process.stdout.write(`CampusEdge API server listening on http://localhost:${PORT}\n`);
  });
}

if (require.main === module) {
  start();
}

module.exports = { server, start };
