# Toast Provider + useToast

| Field | Value |
|---|---|
| **ID** | `CVX-REACT-007` |
| **Category** | react |
| **Language** | TypeScript |
| **Framework / platform** | React 18/19 |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Context-based toast system with auto-dismiss, ARIA live region and no external dependencies.

## File list
- `toast-provider.tsx`

## Dependencies
- react@^18.2 || ^19 - https://react.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```tsx
<ToastProvider><App/></ToastProvider>
const { toast } = useToast(); toast('Saved', 'success');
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
