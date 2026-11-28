# Security Headers Middleware

| Field | Value |
|---|---|
| **ID** | `CVX-NEXT-004` |
| **Category** | nextjs |
| **Language** | TypeScript |
| **Framework / platform** | Next.js 14/15 App Router |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
`middleware.ts` that sets CSP (nonce-based), HSTS, X-Content-Type-Options, Referrer-Policy and Permissions-Policy.

## File list
- `security-middleware.ts`

## Dependencies
- next@^14 || ^15 (App Router) - https://nextjs.org - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
Place as `middleware.ts` (or `src/middleware.ts`). Read the nonce in a server component with `headers().get('x-nonce')` and pass it to `<Script nonce=...>`.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
A nonce-based CSP forces dynamic rendering for pages using the nonce. Test your third-party scripts (analytics, fonts) and add their origins deliberately. This is one layer, not complete security.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
