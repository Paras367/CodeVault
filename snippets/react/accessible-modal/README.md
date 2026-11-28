# Accessible Modal (native <dialog>)

| Field | Value |
|---|---|
| **ID** | `CVX-REACT-008` |
| **Category** | react |
| **Language** | TypeScript |
| **Framework / platform** | React 18/19 |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Modal built on the native `<dialog>` element: focus trap, Escape to close and backdrop click handled by the browser.

## File list
- `accessible-modal.tsx`

## Dependencies
- react@^18.2 || ^19 - https://react.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```tsx
<Modal open={open} onClose={() => setOpen(false)} title="Confirm"><p>Sure?</p></Modal>
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
`<dialog>` is supported in all evergreen browsers since 2022.

## Limitations
None known beyond the notes in the source.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
