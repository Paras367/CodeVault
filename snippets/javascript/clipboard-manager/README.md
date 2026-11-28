# Clipboard Manager

| Field | Value |
|---|---|
| **ID** | `CVX-JS-003` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Copy/paste helpers with async Clipboard API and an `execCommand` fallback for insecure contexts or older browsers; includes a one-line `data-cvx-copy` binder.

## File list
- `clipboard-manager.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { copyText, bindCopyButtons } from './clipboard-manager.js';
await copyText('npm i zod');
bindCopyButtons(); // <button data-cvx-copy="#code">Copy</button>
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
`readText()` needs user permission and a secure context.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/clipboard-manager/clipboard-manager.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
