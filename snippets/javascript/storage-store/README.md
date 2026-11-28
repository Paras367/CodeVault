# Safe Storage with TTL & Namespacing

| Field | Value |
|---|---|
| **ID** | `CVX-JS-006` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
`localStorage`/`sessionStorage` wrapper that never throws (private mode, quota), JSON-serialises, namespaces keys and supports expiry.

## File list
- `storage-store.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { createStore } from './storage-store.js';
const s = createStore('myapp');
s.set('prefs', { theme: 'dark' }, { ttl: 86400000 });
s.get('prefs', { theme: 'light' });
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
Never store tokens/secrets in web storage if XSS is a concern; prefer httpOnly cookies.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/storage-store/storage-store.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
