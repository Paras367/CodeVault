# <cvx-modal> Web Component

| Field | Value |
|---|---|
| **ID** | `CVX-HTML-001` |
| **Category** | html |
| **Language** | JavaScript |
| **Framework / platform** | Web Components (Shadow DOM) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Framework-free custom element wrapping native `<dialog>`: `open`/`close()` API, `cvx-close` event, slotted content, ARIA labelling.

## File list
- `cvx-modal-element.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```html
<script type="module" src="cvx-modal-element.js"></script>
<cvx-modal id="m" heading="Namaste"><p>Content</p></cvx-modal>
<script>document.getElementById('m').open = true</script>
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/html/cvx-modal-element/cvx-modal-element.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
