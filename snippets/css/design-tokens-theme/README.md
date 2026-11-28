# Design Tokens + Light/Dark Theme

| Field | Value |
|---|---|
| **ID** | `CVX-CSS-001` |
| **Category** | css |
| **Language** | CSS |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
CSS custom-property token system with light/dark themes via `data-theme`, system preference fallback, and an optional saffron (kesari) accent preset.

## File list
- `design-tokens-theme.css`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<link rel="stylesheet" href="design-tokens-theme.css">
<html data-theme="dark"> ... </html>
<html data-theme="dark" data-accent="kesari"> ... </html>
```
Toggle with JS: `document.documentElement.dataset.theme = 'light'`. Without `data-theme`, the OS preference is used.

## Configuration & customization
Override any `--cvx-*` variable on `:root` or on a wrapper element for scoped themes.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/css/design-tokens-theme/design-tokens-theme.css
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
