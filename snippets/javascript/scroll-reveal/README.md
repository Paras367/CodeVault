# Scroll Reveal Engine

| Field | Value |
|---|---|
| **ID** | `CVX-JS-002` |
| **Category** | javascript |
| **Language** | JavaScript + CSS |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
IntersectionObserver-based reveal-on-scroll with stagger, directions, once/repeat modes and automatic reduced-motion bypass.

## File list
- `scroll-reveal.css`
- `scroll-reveal.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<link rel="stylesheet" href="scroll-reveal.css"><script type="module">
import { initReveal } from './scroll-reveal.js'; initReveal();
</script>
<h2 data-cvx-reveal="up">Hello</h2>
<li data-cvx-reveal="left" data-cvx-delay="120">Item</li>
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/scroll-reveal/scroll-reveal.css
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
