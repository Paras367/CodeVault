# Async Utilities: Pool, Retry, Timeout, Sleep

| Field | Value |
|---|---|
| **ID** | `CVX-JS-012` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module (browser + Node) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Run N async tasks with a concurrency cap, retry with backoff, timeout wrapper, and abortable sleep.

## File list
- `promise-pool.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { pool, retry, withTimeout } from './promise-pool.js';
const results = await pool(urls.map(u => () => fetch(u)), 5);
const data = await retry(() => getFlaky(), { retries: 4 });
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
