const crypto = require('crypto');

const COOKIE_NAME = 'campusedge_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function sha256Buffer(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

function verifyPassword(inputPassword, expectedPassword) {
  if (typeof inputPassword !== 'string' || typeof expectedPassword !== 'string') return false;
  return crypto.timingSafeEqual(sha256Buffer(inputPassword), sha256Buffer(expectedPassword));
}

function signToken(payload, secret) {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8'));
    if (!payload || typeof payload.exp !== 'number' || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}

function createSessionCookie(secret, isProduction) {
  const now = Date.now();
  const token = signToken({ sub: 'student', iat: now, exp: now + SESSION_TTL_MS }, secret);
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (isProduction) parts.push('Secure');
  return parts.join('; ');
}

function clearSessionCookie(isProduction) {
  const parts = [`${COOKIE_NAME}=`, 'HttpOnly', 'SameSite=Lax', 'Path=/', 'Max-Age=0'];
  if (isProduction) parts.push('Secure');
  return parts.join('; ');
}

function isAuthenticated(req, secret) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[COOKIE_NAME];
  return Boolean(verifyToken(token, secret));
}

module.exports = {
  COOKIE_NAME,
  verifyPassword,
  signToken,
  verifyToken,
  parseCookies,
  createSessionCookie,
  clearSessionCookie,
  isAuthenticated,
};
