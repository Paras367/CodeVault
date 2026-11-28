# Safe Path Join (anti path traversal)

| Field | Value |
|---|---|
| **ID** | `CVX-SEC-002` |
| **Category** | security |
| **Language** | JavaScript |
| **Framework / platform** | Node.js (ESM) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Resolves user-supplied relative paths inside a base directory and throws if the result escapes it (including via symlinks).

## File list
- `safe-path-join.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { safeJoin } from './safe-path-join.js';
const file = await safeJoin('/srv/uploads', req.params.name);
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
TOCTOU races remain possible between check and use; open files with the returned path immediately and keep upload dirs non-executable.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
