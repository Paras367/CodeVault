# Generic Pagination Helpers

| Field | Value |
|---|---|
| **ID** | `CVX-TS-003` |
| **Category** | typescript |
| **Language** | TypeScript |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Typed offset and cursor pagination: `paginate()` for arrays, `Page<T>` response shape, and a page-range builder for UI.

## File list
- `generic-pagination.ts`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
import { paginate, pageRange } from './generic-pagination';
const page = paginate(items, { page: 2, pageSize: 20 });
pageRange(page.page, page.totalPages); // [1,'…',4,5,6,'…',20]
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
