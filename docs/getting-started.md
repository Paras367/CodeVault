# Getting started

CyberVex CodeVault is a folder of small, self-contained, documented code files. Nothing here is a framework: you copy what you need.

1. Browse `INDEX.md` or open `demos/index.html` (serve it: `python3 -m http.server` from the repo root, then visit `/demos/`).
2. Open a snippet folder: `snippets/<category>/<name>/`. Each has the code, a `README.md` (usage, dependencies, limits) and a `snippet.json` (machine-readable metadata).
3. Copy the file into your project, or load it from a CDN (see [cdn-guide.md](cdn-guide.md)).
4. Install any dependency the README lists. Dependencies are never installed for you.

## Conventions

- CSS classes are namespaced `cvx-`; CSS variables are `--cvx-*`.
- Each snippet has an ID like `CVX-JS-005`. The ID appears in the file header comment and the README.
- JavaScript is ESM unless the README says otherwise.
- Python targets 3.10+. Node targets 18+ (20+ recommended).
