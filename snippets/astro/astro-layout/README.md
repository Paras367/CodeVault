# Astro Base Layout with SEO

| Field | Value |
|---|---|
| **ID** | `CVX-ASTRO-001` |
| **Category** | astro |
| **Language** | Astro |
| **Framework / platform** | Astro 4/5 |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
`Layout.astro` with title/description props, canonical URL, Open Graph tags and a `<slot/>`.

## File list
- `Layout.astro`

## Dependencies
- astro - https://astro.build - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```astro
---
import Layout from '../layouts/Layout.astro';
---
<Layout title="Home" description="Welcome"><h1>Hello</h1></Layout>
```
Set `site` in `astro.config.mjs` for canonical URLs.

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
