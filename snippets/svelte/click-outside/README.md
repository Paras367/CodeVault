# click-outside Action

| Field | Value |
|---|---|
| **ID** | `CVX-SVELTE-001` |
| **Category** | svelte |
| **Language** | TypeScript |
| **Framework / platform** | Svelte 4/5 |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Svelte action that calls a callback when a click or touch happens outside an element (menus, dropdowns).

## File list
- `click-outside.ts`

## Dependencies
- svelte@^5 - https://svelte.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```svelte
<div use:clickOutside={() => (open = false)}>...</div>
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
