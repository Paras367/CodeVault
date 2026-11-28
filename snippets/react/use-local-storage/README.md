# useLocalStorage (SSR-safe, cross-tab)

| Field | Value |
|---|---|
| **ID** | `CVX-REACT-002` |
| **Category** | react |
| **Language** | TypeScript |
| **Framework / platform** | React 18/19 |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Persistent state backed by localStorage using `useSyncExternalStore` - hydration-safe and synced across tabs.

## File list
- `use-local-storage.ts`

## Dependencies
- react@^18.2 || ^19 - https://react.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```tsx
const [theme, setTheme] = useLocalStorage<'light'|'dark'>('theme', 'dark');
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Pass a stable `initial` (primitive or module constant) to avoid re-creating callbacks.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
