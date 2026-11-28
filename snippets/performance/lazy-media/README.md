# Lazy Loading for Images & Iframes

| Field | Value |
|---|---|
| **ID** | `CVX-PERF-001` |
| **Category** | performance |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
IntersectionObserver lazy-loader for `data-src`/`data-srcset` with a native `loading=lazy` fast path and blur-up class.

## File list
- `lazy-media.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<img data-src="big.jpg" alt="" width="800" height="450" class="cvx-lazy">
<script type="module">import { lazyMedia } from './lazy-media.js'; lazyMedia();</script>
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Always set `width`/`height` to avoid layout shift. For simple cases `<img loading="lazy">` is enough.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/performance/lazy-media/lazy-media.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
