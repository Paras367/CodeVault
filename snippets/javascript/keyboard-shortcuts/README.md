# Keyboard Shortcut Manager

| Field | Value |
|---|---|
| **ID** | `CVX-JS-004` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Register shortcuts like `mod+k` (Cmd on Mac, Ctrl elsewhere) and `g i` key sequences. Ignores typing in inputs unless allowed.

## File list
- `keyboard-shortcuts.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { Shortcuts } from './keyboard-shortcuts.js';
const sc = new Shortcuts();
sc.on('mod+k', e => openPalette());
sc.on('g h', () => goHome(), { allowInInput: false });
sc.destroy();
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/keyboard-shortcuts/keyboard-shortcuts.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
