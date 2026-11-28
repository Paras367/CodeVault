# Framework guide

| Framework | Folder | Version assumptions |
|---|---|---|
| React | `snippets/react` | 18 or 19, TypeScript |
| Next.js | `snippets/nextjs` | 14/15, **App Router** (not Pages Router) |
| Svelte / SvelteKit | `snippets/svelte`, `snippets/sveltekit` | Svelte 4/5 stores & actions; form action page uses Svelte 5 runes |
| Vue 3 | `snippets/vue` | Composition API |
| Nuxt | `snippets/nuxt` | Nuxt 3 (Nitro auto-imports) |
| Astro | `snippets/astro` | 4/5 |
| Express | `snippets/nodejs`, `snippets/api`, `snippets/security` | 4 or 5 |
| FastAPI | `snippets/api/fastapi-starter` | 0.110+, Pydantic v2 |

Framework-independent snippets (CSS, vanilla JS, TypeScript utilities, Web Components) work everywhere.

## Next.js notes
Files that import `next/server` or Node APIs belong on the server. Do not import server-only snippets from client components.
