# Result<T,E> Pattern

| Field | Value |
|---|---|
| **ID** | `CVX-TS-001` |
| **Category** | typescript |
| **Language** | TypeScript |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Rust-style `Result` type with `ok`, `err`, `map`, `mapErr`, `unwrapOr`, and `tryCatch` / `tryCatchAsync` helpers for explicit error handling.

## File list
- `result-pattern.ts`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
import { ok, err, tryCatchAsync } from './result-pattern';
const r = await tryCatchAsync(() => fetch(url).then(x => x.json()));
if (!r.ok) console.error(r.error); else use(r.value);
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
