# Password Hashing (Argon2id via argon2)

| Field | Value |
|---|---|
| **ID** | `CVX-SEC-001` |
| **Category** | security |
| **Language** | JavaScript |
| **Framework / platform** | Node.js (ESM) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
`hashPassword` / `verifyPassword` using the maintained `argon2` package with OWASP-aligned parameters and rehash detection.

## File list
- `password-hashing.js`

## Dependencies
- argon2@^0.40 - https://github.com/ranisalt/node-argon2 - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { hashPassword, verifyPassword } from './password-hashing.js';
const h = await hashPassword('s3cret'); await verifyPassword(h, 's3cret');
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
Never store plaintext or fast hashes (MD5/SHA). Tune cost parameters to your hardware and re-check OWASP guidance periodically. Add login rate limiting.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
