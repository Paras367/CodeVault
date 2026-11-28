# HTML Escape & URL Allow-list

| Field | Value |
|---|---|
| **ID** | `CVX-SEC-003` |
| **Category** | security |
| **Language** | JavaScript |
| **Framework / platform** | ES module (browser + Node) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
`escapeHtml` for text contexts and `safeUrl` that only allows http(s)/mailto - blocks `javascript:` links.

## File list
- `sanitize-escape.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { escapeHtml, safeUrl } from './sanitize-escape.js';
el.innerHTML = `<a href="${escapeHtml(safeUrl(u))}">${escapeHtml(label)}</a>`;
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
Escaping is context-specific. For rich HTML from users use DOMPurify, and prefer `textContent` over `innerHTML` whenever possible. Not a substitute for a CSP.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/security/sanitize-escape/sanitize-escape.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
