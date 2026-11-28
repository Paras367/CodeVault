# Typed-ish Event Bus (pub/sub)

| Field | Value |
|---|---|
| **ID** | `CVX-JS-007` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Tiny pub/sub with `on`, `once`, `off`, wildcard `*` listener and unsubscribe functions. Errors in one listener do not break others.

## File list
- `event-bus.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { createBus } from './event-bus.js';
const bus = createBus();
const off = bus.on('cart:add', item => console.log(item));
bus.emit('cart:add', { id: 1 }); off();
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
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/event-bus/event-bus.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
