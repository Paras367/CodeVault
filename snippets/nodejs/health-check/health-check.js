// CVX-NODE-007 | health routes (ESM)
import { Router } from 'express';
const timeout = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);

export function healthRoutes({ checks = {}, timeoutMs = 2000 } = {}) {
  const r = Router(); const started = Date.now();
  r.get('/healthz', (_req, res) => res.json({ status: 'ok', uptimeSec: Math.round((Date.now() - started) / 1000) }));
  r.get('/readyz', async (_req, res) => {
    const out = {}; let ok = true;
    await Promise.all(Object.entries(checks).map(async ([name, fn]) => {
      const t = Date.now();
      try { await timeout(Promise.resolve().then(fn), timeoutMs); out[name] = { ok: true, ms: Date.now() - t }; }
      catch (e) { ok = false; out[name] = { ok: false, error: e.message }; }
    }));
    res.status(ok ? 200 : 503).json({ status: ok ? 'ready' : 'degraded', checks: out });
  });
  return r;
}
