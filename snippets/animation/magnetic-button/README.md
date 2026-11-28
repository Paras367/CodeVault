# Magnetic Hover Effect

| Field | Value |
|---|---|
| **ID** | `CVX-ANIM-003` |
| **Category** | animation |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Elements gently follow the cursor within a radius and spring back on leave. Disabled for touch and reduced motion.

## File list
- `magnetic-button.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { magnetic } from './magnetic-button.js';
document.querySelectorAll('.cvx-btn').forEach(el => magnetic(el, { strength: 0.35 }));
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/animation/magnetic-button/magnetic-button.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
