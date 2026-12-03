const fs = require('fs');
const path = require('path');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function tryServeFrontend(req, res, distDir) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return false;
  }

  const indexFile = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexFile)) {
    return false;
  }

  const pathname = new URL(req.url, 'http://localhost').pathname;
  const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(distDir, relPath);

  if (!resolved.startsWith(distDir + path.sep) && resolved !== indexFile) {
    return false;
  }

  let targetFile = null;
  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    targetFile = resolved;
  } else if (!pathname.startsWith('/assets/') && !path.extname(pathname)) {
    targetFile = indexFile;
  }

  if (!targetFile) {
    return false;
  }

  const ext = path.extname(targetFile).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = pathname.startsWith('/assets/')
    ? 'public, max-age=31536000, immutable'
    : 'no-cache';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  });

  if (req.method === 'HEAD') {
    res.end();
  } else {
    fs.createReadStream(targetFile).pipe(res);
  }
  return true;
}

module.exports = { tryServeFrontend };
