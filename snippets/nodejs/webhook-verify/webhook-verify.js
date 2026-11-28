// CVX-NODE-006 | webhook verification (ESM)
import { createHmac, timingSafeEqual } from 'node:crypto';

export function sign(secret, timestamp, rawBody) {
  return createHmac('sha256', secret).update(`${timestamp}.`).update(rawBody).digest('hex');
}
export function verifyWebhook({ secret, rawBody, signature, timestamp, toleranceSec = 300 }) {
  if (!secret || !signature || !timestamp || !rawBody) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > toleranceSec) return false;
  const expected = Buffer.from(sign(secret, timestamp, rawBody), 'hex');
  let given; try { given = Buffer.from(signature.replace(/^sha256=/, ''), 'hex'); } catch { return false; }
  return given.length === expected.length && timingSafeEqual(given, expected);
}
