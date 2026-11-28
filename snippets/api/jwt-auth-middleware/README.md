# JWT Auth Middleware (jose)

| Field | Value |
|---|---|
| **ID** | `CVX-API-003` |
| **Category** | api |
| **Language** | JavaScript |
| **Framework / platform** | Node.js 18+ / Express (ESM) |
| **Difficulty** | Advanced |
| **Version** | 1.0.0 |

## Description
Verifies Bearer JWTs with `jose` (algorithm pinned, issuer/audience checked) and exposes `requireAuth` + `requireRole`.

## File list
- `jwt-auth-middleware.js`

## Dependencies
- jose@^5 - https://github.com/panva/jose - MIT (`npm i jose`)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { requireAuth, requireRole } from './jwt-auth-middleware.js';
app.get('/admin', requireAuth, requireRole('admin'), handler);
```
Env: `JWT_SECRET` (>=32 chars), `JWT_ISSUER`, `JWT_AUDIENCE`.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
This VERIFIES tokens only; issuing, rotation, revocation and refresh flows are your responsibility. Always pin algorithms. Prefer short-lived access tokens, and prefer an auth provider/library for full auth systems.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
