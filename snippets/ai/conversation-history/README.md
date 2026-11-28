# Conversation History Manager (token budget)

| Field | Value |
|---|---|
| **ID** | `CVX-AI-004` |
| **Category** | ai |
| **Language** | TypeScript |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Keeps a chat transcript within an approximate token budget by dropping oldest turns (system prompt preserved). Pluggable token estimator.

## File list
- `conversation-history.ts`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
const h = new ConversationHistory({ maxTokens: 6000 });
h.add('user', 'Hello'); h.add('assistant', 'Hi!');
send(h.messages());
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
