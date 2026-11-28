# Graceful Shutdown

| Field | Value |
|---|---|
| **ID** | `CVX-NODE-002` |
| **Category** | nodejs |
| **Language** | JavaScript |
| **Framework / platform** | Node.js 18+ (ESM) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Handles SIGINT/SIGTERM: stops accepting connections, runs cleanup hooks (DB, queues) with a hard timeout, and exits with the right code.

## File list
- `graceful-shutdown.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import http from 'node:http';
import { gracefulShutdown } from './graceful-shutdown.js';
const server = http.createServer(app).listen(3000);
gracefulShutdown(server, { timeout: 10000, hooks: [async () => db.close()] });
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
