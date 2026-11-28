# Playwright Config + E2E Example

| Field | Value |
|---|---|
| **ID** | `CVX-TEST-003` |
| **Category** | testing |
| **Language** | TypeScript |
| **Framework / platform** | Playwright |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
`playwright.config.ts` with web server auto-start, traces on retry, mobile + desktop projects, and a resilient example test using role locators.

## File list
- `playwright.config.ts`
- `home.spec.ts`

## Dependencies
- @playwright/test - https://playwright.dev - Apache-2.0

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```bash
npm i -D @playwright/test && npx playwright install --with-deps chromium && npx playwright test
```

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
