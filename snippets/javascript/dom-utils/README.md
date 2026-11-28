# DOM Utilities ($, $$, h, delegate)

| Field | Value |
|---|---|
| **ID** | `CVX-JS-008` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Query shortcuts, hyperscript-style element builder `h()`, safe event delegation and `onReady`. Builds text via `textContent` to avoid XSS.

## File list
- `dom-utils.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { $, $$, h, delegate } from './dom-utils.js';
const li = h('li', { class: 'item', onclick: () => alert(1) }, 'Hello');
$('#list').append(li);
delegate(document, 'click', '.item', (e, el) => el.classList.toggle('on'));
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/dom-utils/dom-utils.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
