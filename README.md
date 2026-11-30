# CyberVex CodeVault

**Build Once. Reuse Anywhere.** 

A hand-built library of **105 reusable snippets** for web, backend, scripting and DevOps. Each snippet is a real, self-contained implementation with its own README, dependency list, limits and security notes. Copy a file, load it from a CDN, or browse the live demos.

## Quick start

```bash
python3 -m http.server 8000      # from this folder
# open http://localhost:8000/demos/
```

- Browse everything: [INDEX.md](INDEX.md) or `SNIPPET-CATALOG.json` or [Main Page](https://paras367.github.io/CodeVault/)
- Live demos: `demos/index.html` (searchable catalog, CSS, animation and component pages) or [Demos Live Page](https://paras367.github.io/CodeVault/demos/)
- How to use: [docs/getting-started.md](docs/getting-started.md), [docs/usage-guide.md](docs/usage-guide.md)
- CDN usage: [docs/cdn-guide.md](docs/cdn-guide.md)
- Third-party libraries: [docs/library-dependencies.md](docs/library-dependencies.md)
- Security notes: [docs/security.md](docs/security.md)

## What is inside

| Category folder | Snippets |
|---|---|
| ai | 4 |
| animation | 4 |
| api | 3 |
| astro | 1 |
| bash | 2 |
| cli | 1 |
| css | 12 |
| database | 4 |
| devops | 2 |
| docker | 2 |
| git | 2 |
| html | 3 |
| javascript | 12 |
| nextjs | 4 |
| nodejs | 7 |
| nuxt | 1 |
| other | 3 |
| performance | 3 |
| powershell | 1 |
| python | 8 |
| react | 8 |
| security | 4 |
| svelte | 2 |
| sveltekit | 1 |
| testing | 3 |
| typescript | 6 |
| vue | 2 |

Other folders: `examples/` (small working demos), `demos/` (demo site), `docs/`, `tests/`, `tools/` (catalog builder and validators), `.github/` (CI, issue and PR templates).

## Validate and test

```bash
python3 tools/build-catalog.py          # regenerates INDEX.md, catalog, demo data
python3 tools/validate-snippets.py      # structure, IDs, syntax, README sections, links
node tools/validate-snippets.js         # dependency-free Node validator
node --test tests/js/*.test.mjs         # 12 behavioural tests (Node 18.3+)
python3 -m pytest -q tests/python       # 7 behavioural tests
bash tests/ts/typecheck.sh              # strict tsc on dependency-free TypeScript snippets
```

## Honest scope

- Behaviour is **tested** for the dependency-free JS/Node utilities and the stdlib Python tools listed above.
- Everything else (React, Next.js, Svelte, Vue, Nuxt, Astro, database drivers, FastAPI, AI client, Playwright/Vitest configs) is **syntax-checked** and written against the documented APIs, but not executed against those frameworks here. Treat first use as integration testing.
- Library versions are minimum assumptions. Check upstream docs for current releases.

## Conventions

IDs look like `CVX-JS-005`. CSS uses the `cvx-` prefix and `--cvx-*` variables. Original code, MIT licensed ([LICENSE](LICENSE)). See [CONTRIBUTING.md](CONTRIBUTING.md) to add snippets.

Made with chai in India.
