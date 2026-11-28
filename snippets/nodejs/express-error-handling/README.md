# Express Error Handling Kit

| Field | Value |
|---|---|
| **ID** | `CVX-NODE-004` |
| **Category** | nodejs |
| **Language** | JavaScript |
| **Framework / platform** | Express 4/5 (ESM) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
`AppError`, `asyncHandler`, 404 handler and a central error middleware that returns consistent JSON and hides internals in production.

## File list
- `express-error-handling.js`

## Dependencies
- express@^4.19 or ^5 - https://expressjs.com - MIT (`npm i express`)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import express from 'express';
import { AppError, asyncHandler, notFound, errorHandler } from './express-error-handling.js';
const app = express();
app.get('/u/:id', asyncHandler(async (req, res) => { throw new AppError(404, 'User not found', 'USER_404'); }));
app.use(notFound, errorHandler());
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
