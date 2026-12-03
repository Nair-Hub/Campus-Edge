const http = require('http');
const path = require('path');
const { getConfig } = require('./config');
const { createPool, runMigrations } = require('./db');
const { seed } = require('./seed');
const { createRouter } = require('./router');
const { isAuthenticated } = require('./auth');
const { createRateLimiter } = require('./rateLimit');
const { tryServeFrontend } = require('./static');
const { HttpError, sendJson } = require('./utils');
const { registerAuthRoutes } = require('./routes/auth');
const { registerUserRoutes } = require('./routes/user');
const { registerDashboardRoutes } = require('./routes/dashboard');
const { registerGoalRoutes } = require('./routes/goals');
const { registerQuestionRoutes } = require('./routes/questions');

const FRONTEND_DIST_DIR = path.resolve(__dirname, '..', 'frontend', 'dist');

function createApp(configOverrides = {}) {
  const config = getConfig(configOverrides);
  const pool = configOverrides.pool || createPool(config.databaseUrl);
  const router = createRouter();
  const solveRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 20 });

  router.get(
    '/healthz',
    async (req, res) => {
      try {
        await pool.query('SELECT 1');
        return sendJson(res, 200, { status: 'ok' });
      } catch {
        return sendJson(res, 503, { status: 'error', error: 'Database unavailable' });
      }
    },
    { public: true }
  );

  registerAuthRoutes(router, config);
  registerUserRoutes(router, pool);
  registerDashboardRoutes(router, pool);
  registerGoalRoutes(router, pool);
  registerQuestionRoutes(router, pool, { solveRateLimiter });

  const server = http.createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, 'http://localhost').pathname;

      if (!pathname.startsWith('/api/') && pathname !== '/healthz') {
        if (tryServeFrontend(req, res, FRONTEND_DIST_DIR)) {
          return;
        }
      }

      await router.handle(req, res, async (request, response, route) => {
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

  return { server, config, pool };
}

async function start(configOverrides = {}) {
  const { server, config, pool } = createApp(configOverrides);
  await runMigrations(pool);
  await seed(pool);
  await new Promise((resolve) => {
    server.listen(config.port, resolve);
  });
  process.stdout.write(`CampusEdge server listening on http://localhost:${config.port}\n`);
  return { server, config, pool };
}

if (require.main === module) {
  start().catch((err) => {
    process.stderr.write(`Startup failed: ${err.message}\n`);
    process.exit(1);
  });
}

module.exports = { createApp, start };
