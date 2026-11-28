# HTTP Client with Retry (httpx)

| Field | Value |
|---|---|
| **ID** | `CVX-PY-004` |
| **Category** | python |
| **Language** | Python |
| **Framework / platform** | Python 3.10+ + httpx |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Sync helper around httpx with timeouts, exponential backoff + jitter, honours `Retry-After`, retries only safe conditions.

## File list
- `http_retry.py`

## Dependencies
- httpx>=0.27,<1 - https://www.python-httpx.org - BSD-3 (`pip install httpx`)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```python
from http_retry import get_json
data = get_json("https://api.github.com/repos/python/cpython")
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
