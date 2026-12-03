const http = require('http');
const { getConfig } = require('./config');
const { initDatabase } = require('./db');
const { seed } = require('./seed');
const { createRouter } = require('./router');
const { isAuthenticated } = require('./auth');
const { createRateLimiter } = require('./rateLimit');
const { HttpError, sendJson } = require('./utils');
const { registerAuthRoutes } = require('./routes/auth');
const { registerUserRoutes } = require('./routes/user');
const { registerDashboardRoutes } = require('./routes/dashboard');
const { registerGoalRoutes } = require('./routes/goals');
const { registerQuestionRoutes } = require('./routes/questions');

function createApp(configOverrides = {}) {
  const config = getConfig(configOverrides);
  const router = createRouter();
  const solveRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 20 });

  router.get(
    '/healthz',
    async (req, res) => {
      return sendJson(res, 200, { status: 'ok' });
    },
    { public: true }
  );

  registerAuthRoutes(router, config);
  registerUserRoutes(router);
  registerDashboardRoutes(router);
  registerGoalRoutes(router);
  registerQuestionRoutes(router, { solveRateLimiter });

  const server = http.createServer(async (req, res) => {
    try {
      await router.handle(req, res, async (request, response, route) => {
        const pathname = new URL(request.url, 'http://localhost').pathname;
        if (!pathname.startsWith('/api/') || route.options?.public) {
          return true;
        }
        if (!isAuthenticated(request, config.sessionSecret)) {
          sendJson(response, 401, { error: 'Authentication required' });
          return false;
        }
        return true;
      });
    } catch (err) {
      const statusCode = err instanceof HttpError ? err.statusCode : 500;
      const message = statusCode === 500 ? 'Internal server error' : err.message;
      sendJson(res, statusCode, { error: message });
    }
  });

  return { server, config };
}

async function start(configOverrides = {}) {
  const { server, config } = createApp(configOverrides);
  await initDatabase();
  await seed();
  await new Promise((resolve) => {
    server.listen(config.port, resolve);
  });
  process.stdout.write(`CampusEdge server listening on http://localhost:${config.port}\n`);
  return { server, config };
}

if (require.main === module) {
  start().catch((err) => {
    process.stderr.write(`Startup failed: ${err.message}\n`);
    process.exit(1);
  });
}

module.exports = { createApp, start };
