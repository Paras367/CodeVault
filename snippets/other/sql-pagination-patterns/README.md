# SQL Pagination & Upsert Patterns

| Field | Value |
|---|---|
| **ID** | `CVX-OTHER-003` |
| **Category** | other |
| **Language** | SQL |
| **Framework / platform** | PostgreSQL / SQLite |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Keyset (cursor) pagination, offset pagination, soft-delete view and idempotent upsert. Commented and parameterised.

## File list
- `pagination-and-upsert.sql`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
Run in `psql` or `sqlite3`. Replace table/column names; bind `$1/$2` or `?` parameters from your driver.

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
