# Route Handler Wrapper (validation + errors)

| Field | Value |
|---|---|
| **ID** | `CVX-NEXT-003` |
| **Category** | nextjs |
| **Language** | TypeScript |
| **Framework / platform** | Next.js 14/15 App Router |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
`handler()` wrapper for `route.ts`: Zod body validation, consistent JSON errors, and no stack leaks.

## File list
- `api-route-handler.ts`

## Dependencies
- next@^14 || ^15 (App Router) - https://nextjs.org - MIT
- zod@^3.23 - https://zod.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
// app/api/items/route.ts
import { z } from 'zod'; import { handler } from './api-route-handler';
export const POST = handler({ body: z.object({ name: z.string().min(1) }) }, async ({ body }) => ({ created: body.name }));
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
