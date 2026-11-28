# Typed Event Emitter

| Field | Value |
|---|---|
| **ID** | `CVX-TS-002` |
| **Category** | typescript |
| **Language** | TypeScript |
| **Framework / platform** | Framework-independent |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Fully typed pub/sub: event names and payloads come from one interface, so wrong event names or payloads fail at compile time.

## File list
- `typed-event-emitter.ts`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```ts
type Events = { login: { id: string }; logout: void };
const bus = new TypedEmitter<Events>();
bus.on('login', ({ id }) => console.log(id));
bus.emit('login', { id: 'u1' });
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
