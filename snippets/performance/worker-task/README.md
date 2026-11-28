# Inline Web Worker Task Runner

| Field | Value |
|---|---|
| **ID** | `CVX-PERF-003` |
| **Category** | performance |
| **Language** | JavaScript |
| **Framework / platform** | ES module (browser) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Run a pure function in a Web Worker created from a Blob, returning a Promise. Terminates the worker on completion.

## File list
- `worker-task.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { runInWorker } from './worker-task.js';
const total = await runInWorker((n) => { let s = 0; for (let i = 0; i < n; i++) s += i; return s; }, 5e8);
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
`fn` must be self-contained (no closures). Argument and result must be structured-cloneable. Blob workers may be blocked by strict CSP (`worker-src`).

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/performance/worker-task/worker-task.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
