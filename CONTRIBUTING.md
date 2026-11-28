# Contributing

## Adding a snippet
1. Pick the category folder under `snippets/` and create `snippets/<category>/<slug>/`.
2. Add the code file(s). Put the snippet ID in a header comment (e.g. `CVX-JS-013`).
3. Add `snippet.json` (id, name, category, slug, language, framework, difficulty, description, files, dependencies, version, cdn, path) and a `README.md` containing the sections the validator requires: Description, File list, Dependencies, Installation, Usage, Compatibility, Limitations, CDN availability.
4. Rules: complete working code, no TODO placeholders, no hard-coded secrets, only well-known maintained dependencies (list them with install command, license and docs link), original code only.
5. Run `python3 tools/build-catalog.py && python3 tools/validate-snippets.py`.

## Style
Small, readable, commented where logic is non-obvious, and defensive about errors.
