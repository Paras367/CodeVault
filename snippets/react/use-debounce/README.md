# useDebounce / useDebouncedCallback

| Field | Value |
|---|---|
| **ID** | `CVX-REACT-001` |
| **Category** | react |
| **Language** | TypeScript |
| **Framework / platform** | React 18/19 |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Debounce a value or a callback. Cleans up timers on unmount.

## File list
- `use-debounce.ts`

## Dependencies
- react@^18.2 || ^19 - https://react.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```tsx
const q = useDebounce(input, 300);
const save = useDebouncedCallback((v: string) => api.save(v), 500);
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
