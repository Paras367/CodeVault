# Accessible CSS Tooltip

| Field | Value |
|---|---|
| **ID** | `CVX-CSS-008` |
| **Category** | css |
| **Language** | CSS |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Pure-CSS tooltip using `data-tip`, shown on hover and keyboard focus. Four placements.

## File list
- `css-tooltip.css`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<button class="cvx-tip" data-tip="Copy link" data-pos="bottom">Share</button>
```
Use with focusable elements so keyboard users get the tip too.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
CSS-only tooltips can clip inside `overflow:hidden` parents. Use Floating UI for collision-aware placement.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/css/css-tooltip/css-tooltip.css
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
