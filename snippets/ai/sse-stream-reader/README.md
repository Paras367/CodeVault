# Server-Sent-Events Stream Reader

| Field | Value |
|---|---|
| **ID** | `CVX-AI-002` |
| **Category** | ai |
| **Language** | JavaScript |
| **Framework / platform** | ES module (browser + Node 18+) |
| **Difficulty** | Advanced |
| **Version** | 1.0.0 |

## Description
Parses `text/event-stream` responses from `fetch` (POST) into an async iterator of `{event, data}`; handles chunk boundaries and abort.

## File list
- `sse-stream-reader.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { readSSE } from './sse-stream-reader.js';
const res = await fetch('/api/chat', { method: 'POST', body, signal });
for await (const { event, data } of readSSE(res)) console.log(event, JSON.parse(data));
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/ai/sse-stream-reader/sse-stream-reader.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
