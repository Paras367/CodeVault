# WebSocket with Auto-Reconnect & Heartbeat

| Field | Value |
|---|---|
| **ID** | `CVX-OTHER-001` |
| **Category** | other |
| **Language** | JavaScript |
| **Framework / platform** | ES module (browser) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Reconnecting WebSocket: exponential backoff with jitter, ping/pong heartbeat, message queue while offline and clean `close()`.

## File list
- `websocket-reconnect.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { createSocket } from './websocket-reconnect.js';
const ws = createSocket('wss://example.com/ws', { onMessage: (m) => console.log(m) });
ws.send({ type: 'hello' }); ws.close();
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Server must understand the `ping`/`pong` JSON convention or you should change the heartbeat message.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/other/websocket-reconnect/websocket-reconnect.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
