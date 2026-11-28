# SQLite Helper (better-sqlite3)

| Field | Value |
|---|---|
| **ID** | `CVX-DB-001` |
| **Category** | database |
| **Language** | JavaScript |
| **Framework / platform** | Node.js (ESM) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Opens SQLite with WAL, foreign keys on, runs migrations by `user_version`, and offers a transaction helper.

## File list
- `sqlite-helper.js`

## Dependencies
- better-sqlite3 - https://github.com/WiseLibs/better-sqlite3 - MIT (native build; needs prebuilt binary or build tools)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { openDb } from './sqlite-helper.js';
const db = openDb('app.db', [ 'CREATE TABLE users(id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL)' ]);
db.prepare('INSERT INTO users(email) VALUES (?)').run('a@b.com');
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
Always use `?` placeholders, never string-concatenate user input into SQL.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
