// CVX-SEC-004 (ESM) | needs cookie-parser
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const sign = (secret, v) => createHmac('sha256', secret).update(v).digest('base64url');

export function csrf({ secret, cookie = '__Host-csrf', header = 'x-csrf-token', secure = process.env.NODE_ENV === 'production' } = {}) {
  if (!secret || secret.length < 32) throw new Error('csrf secret must be >= 32 chars');
  return (req, res, next) => {
    let token = req.cookies?.[cookie];
    const valid = token && (() => { const [v, s] = token.split('.'); return v && s && s.length === sign(secret, v).length && timingSafeEqual(Buffer.from(s), Buffer.from(sign(secret, v))); })();
    if (!valid) {
      const v = randomBytes(24).toString('base64url'); token = `${v}.${sign(secret, v)}`;
      res.cookie(secure ? cookie : cookie.replace('__Host-', ''), token, { httpOnly: false, sameSite: 'strict', secure, path: '/' });
    }
    req.csrfToken = () => token;
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    if (req.get(header) === token) return next();
    res.status(403).json({ error: { code: 'CSRF', message: 'Invalid CSRF token' } });
  };
}
