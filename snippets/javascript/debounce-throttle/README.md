# Debounce & Throttle (with cancel/flush)

| Field | Value |
|---|---|
| **ID** | `CVX-JS-001` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Debounce (leading/trailing) and throttle utilities that expose `cancel()` and `flush()` for clean disposal.

## File list
- `debounce-throttle.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { debounce, throttle } from './debounce-throttle.js';
const onType = debounce(q => search(q), 300);
window.addEventListener('scroll', throttle(update, 100));
onType.cancel();
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
