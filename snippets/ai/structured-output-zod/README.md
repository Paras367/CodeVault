# Structured Output with Zod + Auto-repair

| Field | Value |
|---|---|
| **ID** | `CVX-AI-003` |
| **Category** | ai |
| **Language** | TypeScript |
| **Framework / platform** | Node.js 18+ + Zod (provider-agnostic) |
| **Difficulty** | Advanced |
| **Version** | 1.0.0 |

## Description
Ask any LLM for JSON, extract it from fenced/prose output, validate with Zod, and retry once with the validation error fed back.

## File list
- `structured-output-zod.ts`

## Dependencies
- zod@^3.23 - https://zod.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
const schema = z.object({ sentiment: z.enum(['pos','neg','neu']), score: z.number() });
const out = await getStructured(schema, (msgs) => myLlm(msgs), 'Classify: I love chai');
```
`myLlm` is any function `(messages) => Promise<string>`.

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
Treat model output as untrusted input: validate it, never `eval` it, and never use it unescaped in HTML/SQL/shell.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
