// CVX-NODE-005 | rate limiter (ESM)
export function rateLimit({ windowMs = 60_000, max = 60, key = req => req.ip, message = 'Too many requests' } = {}) {
  const hits = new Map();
  const sweep = setInterval(() => { const now = Date.now(); for (const [k, v] of hits) { while (v.length && v[0] <= now - windowMs) v.shift(); if (!v.length) hits.delete(k); } }, windowMs);
  sweep.unref();
  return (req, res, next) => {
    const k = key(req), now = Date.now();
    const arr = hits.get(k) ?? []; while (arr.length && arr[0] <= now - windowMs) arr.shift();
    const remaining = Math.max(0, max - arr.length - 1);
    res.setHeader('RateLimit-Limit', max); res.setHeader('RateLimit-Remaining', remaining);
    if (arr.length >= max) {
      const retry = Math.ceil((arr[0] + windowMs - now) / 1000);
      res.setHeader('Retry-After', retry); hits.set(k, arr);
      return res.status(429).json({ error: { code: 'RATE_LIMITED', message } });
    }
    arr.push(now); hits.set(k, arr); next();
  };
}
