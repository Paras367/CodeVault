# Prisma Client Singleton (Next.js dev-safe)

| Field | Value |
|---|---|
| **ID** | `CVX-DB-003` |
| **Category** | database |
| **Language** | TypeScript |
| **Framework / platform** | Prisma 5/6 + Next.js |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Prevents 'too many connections' from hot-reload by caching `PrismaClient` on `globalThis` in development.

## File list
- `prisma-singleton.ts`

## Dependencies
- @prisma/client + prisma@^5 - https://www.prisma.io - Apache-2.0

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
import { prisma } from '@/lib/prisma-singleton';
const users = await prisma.user.findMany();
```
Run `npx prisma generate` first.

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
