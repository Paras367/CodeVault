# useFetch (abort, loading, error)

| Field | Value |
|---|---|
| **ID** | `CVX-REACT-005` |
| **Category** | react |
| **Language** | TypeScript |
| **Framework / platform** | React 18/19 |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Minimal data-fetching hook with AbortController, race-condition safety and manual `refetch`. For production caching use TanStack Query.

## File list
- `use-fetch.ts`

## Dependencies
- react@^18.2 || ^19 - https://react.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```tsx
const { data, error, loading, refetch } = useFetch<User[]>('/api/users');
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
