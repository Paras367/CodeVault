# PostgreSQL Pool + Transaction Helper

| Field | Value |
|---|---|
| **ID** | `CVX-DB-002` |
| **Category** | database |
| **Language** | JavaScript |
| **Framework / platform** | Node.js + node-postgres (ESM) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Singleton pool, parameterised `query`, and `withTransaction` that rolls back on error and always releases the client.

## File list
- `pg-pool-helper.js`

## Dependencies
- pg@^8 - https://node-postgres.com - MIT (`npm i pg`)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { query, withTransaction } from './pg-pool-helper.js';
await withTransaction(async (c) => { await c.query('UPDATE a SET x=x-1 WHERE id=$1',[1]); await c.query('UPDATE b SET x=x+1 WHERE id=$1',[2]); });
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
