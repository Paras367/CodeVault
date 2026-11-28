# Web Vitals Reporter (no dependency)

| Field | Value |
|---|---|
| **ID** | `CVX-PERF-002` |
| **Category** | performance |
| **Language** | JavaScript |
| **Framework / platform** | ES module (browser) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Collects LCP, CLS and INP-approximation with PerformanceObserver and sends via `sendBeacon` when the page is hidden.

## File list
- `web-vitals-reporter.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { reportVitals } from './web-vitals-reporter.js';
reportVitals('/analytics/vitals');
```
For exact, spec-complete metrics use Google's `web-vitals` package.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Simplified: INP here is the worst interaction duration, not the spec's 98th-percentile calculation.

## CDN availability
Yes. Pin a version tag:

```
https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/performance/web-vitals-reporter/web-vitals-reporter.js
```

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
