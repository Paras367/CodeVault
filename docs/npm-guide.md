# npm guide (future packaging)

Nothing is published. The library is organised so it can later be split into packages. Conceptual names (not registered, check availability before using):

| Package | Would contain |
|---|---|
| `@cybervex/ui` | CSS systems, Web Components |
| `@cybervex/utils` | vanilla JS + TypeScript utilities |
| `@cybervex/node` | logger, shutdown, middleware |
| `@cybervex/animations` | particle, typewriter, magnetic, reveal |

Before publishing: add per-package `package.json` with `exports`, build ESM + types, claim the npm scope, and choose versions with semver.
