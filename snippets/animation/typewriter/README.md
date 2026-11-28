# Typewriter Text Effect

| Field | Value |
|---|---|
| **ID** | `CVX-ANIM-002` |
| **Category** | animation |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Types and deletes a list of phrases with configurable speed and loop. Uses `textContent`, announces nothing noisy to screen readers (static fallback text in `aria-label`).

## File list
- `typewriter.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { typewriter } from './typewriter.js';
const stop = typewriter(document.getElementById('t'), ['Developer', 'Designer', 'Chai lover'], { loop: true });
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/animation/typewriter/typewriter.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
