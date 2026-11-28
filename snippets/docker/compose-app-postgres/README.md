# Docker Compose: App + Postgres + Healthcheck

| Field | Value |
|---|---|
| **ID** | `CVX-DEVOPS-004` |
| **Category** | docker |
| **Language** | YAML |
| **Framework / platform** | Docker Compose |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Local dev stack: app waits for a healthy Postgres, named volume for data, env from `.env`.

## File list
- `docker-compose.yml`
- `.env.example`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```bash
cp .env.example .env && docker compose up --build
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
.env must be git-ignored. Do not reuse the example password anywhere real; do not publish the DB port in production.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
