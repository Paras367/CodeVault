# Logging Config (console + rotating file + JSON)

| Field | Value |
|---|---|
| **ID** | `CVX-PY-003` |
| **Category** | python |
| **Language** | Python |
| **Framework / platform** | Python 3.10+ (stdlib only) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
`setup_logging()` with coloured console, size-rotating file handler and optional JSON formatter.

## File list
- `logging_config.py`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```python
from logging_config import setup_logging
log = setup_logging(level="INFO", file="app.log", json_format=False)
log.info("started")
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
