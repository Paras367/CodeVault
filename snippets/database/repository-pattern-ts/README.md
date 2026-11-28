# Generic Repository Pattern (in-memory + interface)

| Field | Value |
|---|---|
| **ID** | `CVX-DB-004` |
| **Category** | database |
| **Language** | TypeScript |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
A `Repository<T>` interface with an in-memory implementation for tests, so business logic is not tied to a specific database.

## File list
- `repository-pattern.ts`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
const users = new InMemoryRepository<User>();
const u = await users.create({ name: 'Paras' });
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
