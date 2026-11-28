# Persistent Store (localStorage)

| Field | Value |
|---|---|
| **ID** | `CVX-SVELTE-002` |
| **Category** | svelte |
| **Language** | TypeScript |
| **Framework / platform** | Svelte 4/5 (stores) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Writable store synced to localStorage, safe on the server (SvelteKit SSR) and across tabs.

## File list
- `persistent-store.ts`

## Dependencies
- svelte@^5 - https://svelte.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
export const theme = persistent('theme', 'dark');
// in a component: $theme = 'light'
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
