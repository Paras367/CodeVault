# Fetch Client: Timeout, Retry, JSON

| Field | Value |
|---|---|
| **ID** | `CVX-JS-005` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module (browser + Node 18+) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Small `fetch` wrapper with timeout via AbortController, exponential backoff with jitter on network/5xx/429 errors, JSON helpers and a typed `HttpError`.

## File list
- `fetch-client.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { createClient } from './fetch-client.js';
const api = createClient({ baseUrl: 'https://api.example.com', timeout: 8000, retries: 3 });
const user = await api.get('/users/1');
await api.post('/users', { name: 'Paras' });
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Retries POST too; only enable retries for idempotent endpoints, or use idempotency keys.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/fetch-client/fetch-client.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
