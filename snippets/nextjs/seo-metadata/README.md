# SEO Metadata Generator

| Field | Value |
|---|---|
| **ID** | `CVX-NEXT-001` |
| **Category** | nextjs |
| **Language** | TypeScript |
| **Framework / platform** | Next.js 14/15 App Router |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
`buildMetadata()` helper producing title template, canonical, Open Graph and Twitter tags for `generateMetadata`.

## File list
- `seo-metadata.ts`

## Dependencies
- next@^14 || ^15 (App Router) - https://nextjs.org - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
export const metadata = buildMetadata({ title: 'About', description: 'Who we are', path: '/about' });
```
Set `NEXT_PUBLIC_SITE_URL`.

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
