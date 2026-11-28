// CVX-API-003 | JWT verification (ESM). npm i jose
import { jwtVerify } from 'jose';

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32) throw new Error('JWT_SECRET must be set and at least 32 characters');
const key = new TextEncoder().encode(secret);
const opts = { algorithms: ['HS256'], issuer: process.env.JWT_ISSUER, audience: process.env.JWT_AUDIENCE };

export async function requireAuth(req, res, next) {
  const m = /^Bearer (.+)$/.exec(req.get('authorization') ?? '');
  if (!m) return res.status(401).json({ error: { code: 'UNAUTHENTICATED', message: 'Missing bearer token' } });
  try { const { payload } = await jwtVerify(m[1], key, opts); req.user = payload; next(); }
  catch { res.status(401).json({ error: { code: 'INVALID_TOKEN', message: 'Invalid or expired token' } }); }
}
export const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user?.role) ? next() : res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } });
