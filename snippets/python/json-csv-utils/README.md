# JSON & CSV Utilities

| Field | Value |
|---|---|
| **ID** | `CVX-PY-006` |
| **Category** | python |
| **Language** | Python |
| **Framework / platform** | Python 3.10+ (stdlib only) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Atomic JSON writes (temp file + rename), safe JSON reads with default, CSV <-> list-of-dicts helpers with UTF-8-sig for Excel.

## File list
- `json_csv_utils.py`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```python
from json_csv_utils import write_json_atomic, read_json, read_csv, write_csv
write_json_atomic("data.json", {"a": 1})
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
