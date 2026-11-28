# Interactive Particle Network (Canvas)

| Field | Value |
|---|---|
| **ID** | `CVX-ANIM-001` |
| **Category** | animation |
| **Language** | JavaScript |
| **Framework / platform** | Canvas 2D |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Particles connected by lines when close, repelled by the pointer. HiDPI-aware, pauses off-screen/hidden tab, respects reduced motion.

## File list
- `particle-canvas.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { particleNetwork } from './particle-canvas.js';
const stop = particleNetwork(document.querySelector('canvas'), { count: 80, color: '255,153,51' });
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
O(n^2) link checks: keep `count` under ~150.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/animation/particle-canvas/particle-canvas.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
