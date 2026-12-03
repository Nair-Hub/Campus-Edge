function createRateLimiter({ windowMs = 60_000, maxRequests = 20 } = {}) {
  const hits = new Map();

  function getClientKey(req) {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.trim()) {
      return forwarded.split(',')[0].trim();
    }
    return req.socket?.remoteAddress || 'unknown';
  }

  function check(req) {
    const key = getClientKey(req);
    const now = Date.now();
    const windowStart = now - windowMs;

    const timestamps = (hits.get(key) || []).filter((ts) => ts > windowStart);
    if (timestamps.length >= maxRequests) {
      const oldest = timestamps[0];
      const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      hits.set(key, timestamps);
      return { allowed: false, retryAfterSec };
    }

    timestamps.push(now);
    hits.set(key, timestamps);
    return { allowed: true, retryAfterSec: 0 };
  }

  return { check };
}

module.exports = { createRateLimiter };
