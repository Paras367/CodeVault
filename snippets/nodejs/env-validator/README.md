# Dependency-free Env Validator

| Field | Value |
|---|---|
| **ID** | `CVX-NODE-003` |
| **Category** | nodejs |
| **Language** | JavaScript |
| **Framework / platform** | Node.js 18+ (ESM) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Validate required/typed environment variables without libraries. Collects all problems and throws once.

## File list
- `env-validator.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { loadEnv } from './env-validator.js';
const env = loadEnv({ PORT: { type: 'number', default: 3000 }, DB_URL: { type: 'string', required: true } });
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
