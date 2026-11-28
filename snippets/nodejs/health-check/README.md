# Health & Readiness Endpoints

| Field | Value |
|---|---|
| **ID** | `CVX-NODE-007` |
| **Category** | nodejs |
| **Language** | JavaScript |
| **Framework / platform** | Express/Node http (ESM) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
`/healthz` (liveness) and `/readyz` (readiness) with pluggable dependency checks and per-check timeouts.

## File list
- `health-check.js`

## Dependencies
- express@^4.19 or ^5 - https://expressjs.com - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { healthRoutes } from './health-check.js';
app.use(healthRoutes({ checks: { db: () => pool.query('select 1') } }));
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
