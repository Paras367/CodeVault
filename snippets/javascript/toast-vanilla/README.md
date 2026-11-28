# Toast Notifications (Vanilla)

| Field | Value |
|---|---|
| **ID** | `CVX-JS-011` |
| **Category** | javascript |
| **Language** | JavaScript + CSS |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Accessible toast system (`role=status`/`alert`), queue limit, auto-dismiss with hover pause, 4 variants.

## File list
- `toast-vanilla.css`
- `toast-vanilla.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { toast } from './toast-vanilla.js';
toast.success('Saved!'); toast.error('Failed', { duration: 6000 });
```
Include `toast-vanilla.css` once.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/Paras367/CodeVault/snippets/javascript/toast-vanilla/toast-vanilla.css
```

```
https://cdn.jsdelivr.net/gh/Paras367/CodeVault/snippets/javascript/toast-vanilla/toast-vanilla.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
