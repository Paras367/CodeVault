# Node.js Multi-stage Dockerfile

| Field | Value |
|---|---|
| **ID** | `CVX-DEVOPS-003` |
| **Category** | docker |
| **Language** | Dockerfile |
| **Framework / platform** | Docker |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Small, non-root production image: deps layer cached, prod-only node_modules, healthcheck, `tini`-style signal handling via `--init` guidance.

## File list
- `Dockerfile`
- `.dockerignore`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```bash
docker build -t myapp .
docker run --init -p 3000:3000 myapp
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Assumes `server.js` entry and a `/healthz` endpoint (see CVX-NODE-007). Add a build stage if you compile TypeScript.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
