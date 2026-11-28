# useDebouncedRef Composable

| Field | Value |
|---|---|
| **ID** | `CVX-VUE-002` |
| **Category** | vue |
| **Language** | TypeScript |
| **Framework / platform** | Vue 3 |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
A ref whose debounced twin updates after a delay. Great for search boxes.

## File list
- `use-debounced-ref.ts`

## Dependencies
- vue@^3.4 - https://vuejs.org - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
const { value, debounced } = useDebouncedRef('', 300);
watch(debounced, q => search(q));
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
