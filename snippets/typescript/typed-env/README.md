# Type-safe Environment Variables (Zod)

| Field | Value |
|---|---|
| **ID** | `CVX-TS-005` |
| **Category** | typescript |
| **Language** | TypeScript |
| **Framework / platform** | Node / Next.js / Vite |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Validate `process.env` once at startup with Zod and get a fully-typed, frozen config object. Fails fast with readable errors.

## File list
- `typed-env.ts`

## Dependencies
- zod@^3.23 - https://zod.dev - MIT (`npm i zod`)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
import { env } from './typed-env';
console.log(env.PORT); // number
```
Add new variables to the schema, never read `process.env` directly elsewhere.

## Configuration & customization
Edit `schema`. For Vite use `import.meta.env`; for Next.js client code only `NEXT_PUBLIC_*` is exposed.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
Never prefix secrets with `NEXT_PUBLIC_`/`VITE_` - they are bundled into client code.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
