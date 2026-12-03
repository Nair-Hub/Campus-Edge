const { sendJson, setCorsHeaders } = require('./utils');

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

  const add = (method, path, handler) => {
    routes.push({ method: method.toUpperCase(), path, handler });
  };

  const handle = async (req, res) => {
    setCorsHeaders(res);

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      return res.end();
    }

    const parsedUrl = new URL(req.url, 'http://localhost');
    const pathname = parsedUrl.pathname;
    const query = Object.fromEntries(parsedUrl.searchParams.entries());
    const method = req.method.toUpperCase();

    for (const route of routes) {
      if (route.method !== method) continue;
      const params = matchPath(route.path, pathname);
      if (params) {
        return route.handler(req, res, { params, query, pathname });
      }
    }

    return sendJson(res, 404, { error: 'Route not found' });
  };

  return {
    get: (path, handler) => add('GET', path, handler),
    post: (path, handler) => add('POST', path, handler),
    put: (path, handler) => add('PUT', path, handler),
    delete: (path, handler) => add('DELETE', path, handler),
    handle,
  };
}

module.exports = { createRouter };
