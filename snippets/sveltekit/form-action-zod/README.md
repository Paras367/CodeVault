# SvelteKit Form Action with Zod

| Field | Value |
|---|---|
| **ID** | `CVX-SVELTE-003` |
| **Category** | sveltekit |
| **Language** | TypeScript |
| **Framework / platform** | SvelteKit 2 |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
`+page.server.ts` default action validating FormData with Zod and returning field errors via `fail()`; includes the `+page.svelte` using `use:enhance`.

## File list
- `+page.server.ts`
- `+page.svelte`

## Dependencies
- @sveltejs/kit@^2 - https://svelte.dev/docs/kit - MIT
- zod@^3.23 - https://zod.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
Copy both files into `src/routes/contact/`. Needs `npm i zod`.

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
