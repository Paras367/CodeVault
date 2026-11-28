# Zero-dependency JSON Logger

| Field | Value |
|---|---|
| **ID** | `CVX-NODE-001` |
| **Category** | nodejs |
| **Language** | JavaScript |
| **Framework / platform** | Node.js 18+ (ESM) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Leveled structured logger with child loggers, timestamps, JSON output in production and pretty colours in development. Redacts sensitive keys.

## File list
- `logger.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { createLogger } from './logger.js';
const log = createLogger({ level: 'info', name: 'api' });
log.info('server up', { port: 3000 });
const req = log.child({ reqId: 'abc' }); req.error('boom', new Error('x'));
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
