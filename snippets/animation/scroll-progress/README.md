# Scroll Progress Bar (CSS scroll-timeline + JS fallback)

| Field | Value |
|---|---|
| **ID** | `CVX-ANIM-004` |
| **Category** | animation |
| **Language** | CSS + JavaScript |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Reading-progress bar using CSS `animation-timeline: scroll()` where supported, with a tiny rAF-throttled JS fallback.

## File list
- `scroll-progress.css`
- `scroll-progress.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<div class="cvx-progress" aria-hidden="true"></div>
<link rel="stylesheet" href="scroll-progress.css"><script src="scroll-progress.js" defer></script>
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/animation/scroll-progress/scroll-progress.css
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
