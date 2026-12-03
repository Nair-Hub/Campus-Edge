const { getIstDateStr } = require('./streak');

const MAX_BODY_BYTES = 256 * 1024;

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

const getTodayStr = () => getIstDateStr(new Date());

const sendJson = (res, statusCode, data, extraHeaders = {}) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json', ...extraHeaders });
  res.end(JSON.stringify(data));
};

const parseBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = '';
    let size = 0;
    let rejected = false;

    req.on('data', (chunk) => {
      if (rejected) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        rejected = true;
        reject(new HttpError(413, 'Request body too large'));
        req.destroy();
        return;
      }
      body += chunk.toString('utf-8');
    });

    req.on('end', () => {
      if (rejected) return;
      if (!body.trim()) return resolve({});
      try {
        const parsed = JSON.parse(body);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return reject(new HttpError(400, 'Request body must be a JSON object'));
        }
        return resolve(parsed);
      } catch {
        return reject(new HttpError(400, 'Invalid JSON request body'));
      }
    });

    req.on('error', (err) => {
      if (!rejected) reject(err);
    });
  });
};

const parseOptions = (opts) => {
  if (!opts) return [];
  if (Array.isArray(opts)) return opts;
  try {
    return JSON.parse(opts);
  } catch {
    return [];
  }
};

module.exports = {
  HttpError,
  getTodayStr,
  sendJson,
  parseBody,
  parseOptions,
};
