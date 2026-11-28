# CSRF Token (signed double-submit)

| Field | Value |
|---|---|
| **ID** | `CVX-SEC-004` |
| **Category** | security |
| **Language** | JavaScript |
| **Framework / platform** | Express (ESM) |
| **Difficulty** | Advanced |
| **Version** | 1.0.0 |

## Description
HMAC-signed double-submit cookie CSRF protection for cookie-authenticated Express apps.

## File list
- `csrf-double-submit.js`

## Dependencies
- cookie-parser - https://github.com/expressjs/cookie-parser - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { csrf } from './csrf-double-submit.js';
app.use(cookieParser()); app.use(csrf({ secret: process.env.CSRF_SECRET }));
// client sends header 'x-csrf-token' with value from GET /csrf-token
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
In non-production the cookie name drops the `__Host-` prefix (HTTP localhost), so read the matching name on the client.

## Security considerations
`__Host-` cookies require HTTPS. Pair with SameSite cookies on your session. If you use bearer tokens in headers only (no cookies), CSRF does not apply.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
