# Memoize + LRU Cache

| Field | Value |
|---|---|
| **ID** | `CVX-JS-009` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
LRU cache with optional TTL and a `memoize()` wrapper (sync or async, de-duplicates in-flight promises).

## File list
- `memoize-lru.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { LRU, memoize } from './memoize-lru.js';
const getUser = memoize(async id => (await fetch('/u/' + id)).json(), { max: 100, ttl: 60000 });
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
