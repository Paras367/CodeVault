# Error Boundary with Reset

| Field | Value |
|---|---|
| **ID** | `CVX-REACT-006` |
| **Category** | react |
| **Language** | TypeScript |
| **Framework / platform** | React 18/19 |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Class-based boundary with fallback render prop, `onError` reporting and `resetKeys` for automatic recovery.

## File list
- `error-boundary.tsx`

## Dependencies
- react@^18.2 || ^19 - https://react.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```tsx
<ErrorBoundary fallback={({ error, reset }) => <button onClick={reset}>{error.message} - retry</button>}>
  <App/>
</ErrorBoundary>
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
