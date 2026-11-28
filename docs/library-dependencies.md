# Library dependencies

Most snippets have **zero dependencies**. The ones that use third-party packages are listed here. Versions are minimum assumptions, so check each project's docs for current releases. Nothing is installed automatically.

| Package | Used by | Install | License | Docs |
|---|---|---|---|---|
| zod | CVX-TS-005/006, CVX-NEXT-003, CVX-SVELTE-003, CVX-NUXT-001, CVX-AI-003, CVX-API-002 | `npm i zod` | MIT | https://zod.dev |
| express | CVX-NODE-004/007, CVX-API-002 | `npm i express` | MIT | https://expressjs.com |
| helmet, cors | CVX-API-002 | `npm i helmet cors` | MIT | https://helmetjs.github.io |
| jose | CVX-API-003 | `npm i jose` | MIT | https://github.com/panva/jose |
| argon2 | CVX-SEC-001 | `npm i argon2` | MIT | https://github.com/ranisalt/node-argon2 |
| better-sqlite3 | CVX-DB-001 | `npm i better-sqlite3` | MIT | https://github.com/WiseLibs/better-sqlite3 |
| pg | CVX-DB-002 | `npm i pg` | MIT | https://node-postgres.com |
| @prisma/client, prisma | CVX-DB-003 | `npm i @prisma/client && npm i -D prisma` | Apache-2.0 | https://www.prisma.io |
| react | CVX-REACT-* | `npm i react react-dom` | MIT | https://react.dev |
| next | CVX-NEXT-* | `npm i next` | MIT | https://nextjs.org |
| svelte, @sveltejs/kit | CVX-SVELTE-* | see Svelte docs | MIT | https://svelte.dev |
| vue, nuxt | CVX-VUE-*, CVX-NUXT-001 | `npm i vue` / Nuxt CLI | MIT | https://vuejs.org, https://nuxt.com |
| astro | CVX-ASTRO-001 | Astro CLI | MIT | https://astro.build |
| vitest, @vitest/coverage-v8 | CVX-TEST-001 | `npm i -D vitest @vitest/coverage-v8` | MIT | https://vitest.dev |
| @playwright/test | CVX-TEST-003 | `npm i -D @playwright/test` | Apache-2.0 | https://playwright.dev |
| httpx | CVX-PY-004 | `pip install httpx` | BSD-3 | https://www.python-httpx.org |
| typer, rich | CVX-PY-008 | `pip install typer rich` | MIT | https://typer.tiangolo.com |
| fastapi, uvicorn, pydantic, pydantic-settings | CVX-API-001 | `pip install fastapi uvicorn pydantic pydantic-settings` | MIT / BSD-3 | https://fastapi.tiangolo.com |
| pytest | CVX-TEST-002 | `pip install pytest` | MIT | https://pytest.org |

## Verify before installing
Typosquatting is real. Copy package names from this table or the official docs, not from memory, and check the publisher on npm/PyPI.

## Removing a dependency
Zod-based snippets can be reduced to hand-written validators (see CVX-NODE-003 for a dependency-free env validator and CVX-JS-010 for a dependency-free form validator).
