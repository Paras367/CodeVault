# Typed API Client with Zod Validation

| Field | Value |
|---|---|
| **ID** | `CVX-TS-006` |
| **Category** | typescript |
| **Language** | TypeScript |
| **Framework / platform** | Browser / Node 18+ |
| **Difficulty** | Advanced |
| **Version** | 1.0.0 |

## Description
Fetch client where each endpoint declares a Zod response schema; responses are validated at runtime and returned as `Result`. No `any`.

## File list
- `typed-api-client.ts`

## Dependencies
- zod@^3.23 - https://zod.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
import { z } from 'zod';
import { createApi } from './typed-api-client';
const api = createApi('https://api.example.com');
const r = await api.get('/users/1', z.object({ id: z.number(), name: z.string() }));
if (r.ok) console.log(r.value.name);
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
