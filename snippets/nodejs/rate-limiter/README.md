# In-memory Rate Limiter Middleware

| Field | Value |
|---|---|
| **ID** | `CVX-NODE-005` |
| **Category** | nodejs |
| **Language** | JavaScript |
| **Framework / platform** | Express/Connect (ESM) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Sliding-window limiter with per-key buckets, standard `RateLimit-*` headers and automatic cleanup. Pluggable key function.

## File list
- `rate-limiter.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { rateLimit } from './rate-limiter.js';
app.use('/api', rateLimit({ windowMs: 60_000, max: 100 }));
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
In-memory only: per process, resets on restart. Use Redis (e.g. `rate-limiter-flexible`) when running multiple instances. Set `app.set('trust proxy', ...)` correctly behind a proxy or `req.ip` will be wrong.

## Security considerations
Rate limiting reduces abuse but is not a complete defence; combine with auth, WAF and monitoring.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
