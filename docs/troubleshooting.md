# Troubleshooting

| Symptom | Fix |
|---|---|
| `Failed to load module script` / CORS error when opening a demo | Serve over HTTP: `python3 -m http.server 8000`, then open `http://localhost:8000/demos/`. |
| `Cannot use import statement outside a module` (Node) | Set `"type": "module"` or rename to `.mjs`. |
| `window is not defined` (Next/SvelteKit/Nuxt) | Use the snippet only on the client (`'use client'`, `onMount`, `onMounted`). |
| Copy button says "Serve over HTTP" | `fetch()` of local files is blocked on `file://`. |
| Next.js middleware CSP blocks scripts | Pass the `x-nonce` header value to `<Script nonce>`; add trusted origins to the policy. |
| CDN file 404 | Check the Git tag exists and the repo is public. |
| `better-sqlite3` install fails | Install build tools or use a Node version with prebuilt binaries. |
| Validator says "SKIPPED" | The optional tool (node, tsc, PyYAML) is missing; install it for a complete check. |
