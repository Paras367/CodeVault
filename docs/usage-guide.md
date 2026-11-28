# Usage guide

## Vanilla HTML project
```html
<link rel="stylesheet" href="css/design-tokens-theme.css">
<link rel="stylesheet" href="css/glass-panel.css">
<script type="module">
  import { toast } from './js/toast-vanilla.js';
  toast.success('Namaste!');
</script>
```
ES modules need HTTP, not `file://`.

## React / Next.js
Copy hooks (`use-*.ts`) into `src/hooks/`. In Next.js App Router, files using hooks or `window` need `'use client'` at the top of the importing component.

## Node.js
Snippets under `snippets/nodejs/` are ESM. Set `"type": "module"` in `package.json` or rename to `.mjs`.

## Python
Copy the module next to your script. Hyphenated CLI files (e.g. `file-organizer.py`) are meant to be run, not imported; underscore-named files (e.g. `logging_config.py`) are importable.

## Finding things
`SNIPPET-CATALOG.json` has every snippet with language, framework, difficulty and file list. Re-generate indexes after adding snippets: `python3 tools/build-catalog.py`.
