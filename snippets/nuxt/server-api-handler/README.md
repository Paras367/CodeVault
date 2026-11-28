# Nuxt Server Route with Validation

| Field | Value |
|---|---|
| **ID** | `CVX-NUXT-001` |
| **Category** | nuxt |
| **Language** | TypeScript |
| **Framework / platform** | Nuxt 3 (Nitro) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
`server/api/items.post.ts` using `readValidatedBody` + Zod and `createError` for proper status codes.

## File list
- `items.post.ts`

## Dependencies
- nuxt@^3 - https://nuxt.com - MIT
- zod@^3.23 - https://zod.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
Copy to `server/api/items.post.ts`. Needs `npm i zod`.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
`defineEventHandler`, `readValidatedBody`, `createError` are Nitro auto-imports - this file only works inside a Nuxt project.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
