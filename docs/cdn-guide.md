# CDN guide (jsDelivr)

Replace `USERNAME`, `REPOSITORY` and `VERSION` (a Git tag such as `1.0.0`). **Always pin a tag in production**, never `@main`.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/css/glass-panel/glass-panel.css">
<script type="module">
  import { toast } from 'https://cdn.jsdelivr.net/gh/USERNAME/REPOSITORY@1.0.0/snippets/javascript/toast-vanilla/toast-vanilla.js';
</script>
```

## What can load directly from a CDN
| Kind | CDN-ready? |
|---|---|
| Standalone CSS (`snippets/css`) | Yes |
| Browser ES modules with no imports (most of `snippets/javascript`, `animation`, `html`) | Yes (`type="module"`) |
| TypeScript, JSX/TSX, Svelte, Vue, Astro | No: need a build step |
| Node.js, Python, shell, SQL, YAML | No: server/tool code |
| Anything with third-party imports | No: needs bundling and the dependency |

## Notes
- jsDelivr serves GitHub files only from public repositories with a tag or commit.
- Add Subresource Integrity (`integrity="sha384-..."` + `crossorigin`) for CSS/classic scripts when you can.
- Your CSP must allow `cdn.jsdelivr.net` for `style-src`/`script-src`.
