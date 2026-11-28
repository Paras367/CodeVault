# AI API Client (Anthropic Messages, retry + usage)

| Field | Value |
|---|---|
| **ID** | `CVX-AI-001` |
| **Category** | ai |
| **Language** | JavaScript |
| **Framework / platform** | Node.js 18+ (ESM), provider: Anthropic |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Small client for the Anthropic Messages API using `fetch`: reads key and model from env, retries 429/5xx with `retry-after`, tracks token usage.

## File list
- `ai-client-retry.js`

## Dependencies
- Anthropic API account - https://docs.anthropic.com (no SDK required)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```js
import { createAi } from './ai-client-retry.js';
const ai = createAi();
const { text, usage } = await ai.complete({ system: 'Be brief.', messages: [{ role: 'user', content: 'Hi' }], maxTokens: 300 });
console.log(text, ai.totals());
```
Env: `ANTHROPIC_API_KEY`, `AI_MODEL` (set to a current model id from the Anthropic docs).

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
No streaming here (see CVX-AI-002). API version header and model ids change over time; check the docs.

## Security considerations
Keep the API key server-side only. Never ship it in browser code. Validate and size-limit user input before sending to a model.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
