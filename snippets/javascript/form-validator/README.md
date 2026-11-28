# Declarative Form Validator

| Field | Value |
|---|---|
| **ID** | `CVX-JS-010` |
| **Category** | javascript |
| **Language** | JavaScript |
| **Framework / platform** | ES module |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Rule-based form validation (required, email, minLength, pattern, match, custom) with accessible `aria-invalid` + error messages.

## File list
- `form-validator.js`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { validateForm } from './form-validator.js';
form.addEventListener('submit', e => {
  const { ok, data } = validateForm(form, {
    email: ['required', 'email'], password: ['required', ['minLength', 8]], confirm: [['match', 'password']],
  });
  if (!ok) e.preventDefault();
});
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
