const { sendJson } = require('./utils');

function matchPath(pattern, pathname) {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = pathname.split('/').filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;

  const params = {};
  for (let i = 0; i < patternParts.length; i += 1) {
    if (patternParts[i].startsWith(':')) {
      params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}

function createRouter() {
  const routes = [];

  const add = (method, path, handler, options = {}) => {
    routes.push({ method: method.toUpperCase(), path, handler, options });
  };

  const handle = async (req, res, beforeRoute) => {
    const parsedUrl = new URL(req.url, 'http://localhost');
    const pathname = parsedUrl.pathname;
    const query = Object.fromEntries(parsedUrl.searchParams.entries());
    const method = req.method.toUpperCase();

    for (const route of routes) {
      if (route.method !== method) continue;
      const params = matchPath(route.path, pathname);
      if (params) {
        if (beforeRoute) {
          const ok = await beforeRoute(req, res, route);
          if (!ok) return;
        }
        return route.handler(req, res, { params, query, pathname });
      }
    }

    if (beforeRoute && pathname.startsWith('/api/')) {
      const ok = await beforeRoute(req, res, { options: { public: false } });
      if (!ok) return;
    }

    return sendJson(res, 404, { error: 'Route not found' });
  };

  return {
    get: (path, handler, options) => add('GET', path, handler, options),
    post: (path, handler, options) => add('POST', path, handler, options),
    put: (path, handler, options) => add('PUT', path, handler, options),
    delete: (path, handler, options) => add('DELETE', path, handler, options),
    handle,
  };
}

module.exports = { createRouter };
