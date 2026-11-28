# <cvx-code> Code Block with Copy

| Field | Value |
|---|---|
| **ID** | `CVX-HTML-002` |
| **Category** | html |
| **Language** | JavaScript |
| **Framework / platform** | Web Components |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Code panel custom element with language label and copy button. Content is set via `textContent` (no HTML injection).

## File list
- `cvx-copy-code-element.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<script type="module" src="cvx-copy-code-element.js"></script>
<cvx-code lang="js">const x = 1;</cvx-code>
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
No syntax highlighting. Pair with Shiki or Prism if needed.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/html/cvx-copy-code-element/cvx-copy-code-element.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
