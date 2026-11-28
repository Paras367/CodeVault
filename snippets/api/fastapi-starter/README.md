# FastAPI App with Errors, CORS & Health

| Field | Value |
|---|---|
| **ID** | `CVX-API-001` |
| **Category** | api |
| **Language** | Python |
| **Framework / platform** | FastAPI |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Production-minded FastAPI skeleton: typed settings, strict CORS from env, request-id middleware, consistent error JSON, `/healthz`, paginated list endpoint.

## File list
- `fastapi_starter.py`

## Dependencies
- fastapi>=0.110 - https://fastapi.tiangolo.com - MIT
- uvicorn>=0.29 - https://www.uvicorn.org - BSD-3
- pydantic>=2.6 / pydantic-settings>=2.2 - https://docs.pydantic.dev - MIT

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```bash
pip install "fastapi>=0.110" "uvicorn[standard]>=0.29" "pydantic>=2.6" "pydantic-settings>=2.2"
uvicorn fastapi_starter:app --reload
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
In-memory `_DB` is a demo only; swap for a real database.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
