# Animated Gradient Border

| Field | Value |
|---|---|
| **ID** | `CVX-CSS-003` |
| **Category** | css |
| **Language** | CSS |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Rotating conic-gradient border using `@property` for smooth angle animation; falls back to a static gradient in browsers without `@property`.

## File list
- `animated-border.css`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<div class="cvx-anim-border"><div class="cvx-anim-border__inner">Content</div></div>
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
`@property` needs Chrome 85+, Safari 16.4+, Firefox 128+. Older browsers show a static gradient border.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/css/animated-border/animated-border.css
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
