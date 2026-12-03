const {
  verifyPassword,
  createSessionCookie,
  clearSessionCookie,
  isAuthenticated,
} = require('../auth');
const { HttpError, parseBody, sendJson } = require('../utils');

function registerAuthRoutes(router, config) {
  router.get(
    '/api/auth/session',
    async (req, res) => {
      const authenticated = isAuthenticated(req, config.sessionSecret);
      return sendJson(res, 200, { success: true, data: { authenticated } });
    },
    { public: true }
  );

  router.post(
    '/api/auth/login',
    async (req, res) => {
      const body = await parseBody(req);
      if (typeof body.password !== 'string' || body.password.length === 0) {
        throw new HttpError(400, 'Password is required');
      }

      if (!verifyPassword(body.password, config.appPassword)) {
        return sendJson(res, 401, { error: 'Invalid password' });
      }

      const secureCookie =
        config.isProduction || req.headers['x-forwarded-proto'] === 'https';
      const cookie = createSessionCookie(config.sessionSecret, secureCookie);

      return sendJson(
        res,
        200,
        { success: true, data: { authenticated: true } },
        { 'Set-Cookie': cookie }
      );
    },
    { public: true }
  );

  router.post(
    '/api/auth/logout',
    async (req, res) => {
      const secureCookie =
        config.isProduction || req.headers['x-forwarded-proto'] === 'https';
      const cookie = clearSessionCookie(secureCookie);
      return sendJson(
        res,
        200,
        { success: true, data: { authenticated: false } },
        { 'Set-Cookie': cookie }
      );
    },
    { public: true }
  );
}

module.exports = { registerAuthRoutes };
