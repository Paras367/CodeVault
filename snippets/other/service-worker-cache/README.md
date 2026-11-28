# Service Worker: Offline Cache (stale-while-revalidate)

| Field | Value |
|---|---|
| **ID** | `CVX-OTHER-002` |
| **Category** | other |
| **Language** | JavaScript |
| **Framework / platform** | Service Worker |
| **Difficulty** | Advanced |
| **Version** | 1.0.0 |

## Description
Precaches an app shell and serves other GET requests stale-while-revalidate with versioned cache cleanup.

## File list
- `service-worker-cache.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/service-worker-cache.js');
```
Serve from site root; bump `VERSION` to invalidate.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Does not cache cross-origin requests; HTML may be stale for one visit. Test updates carefully.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
