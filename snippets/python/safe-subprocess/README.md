# Safe Subprocess Runner

| Field | Value |
|---|---|
| **ID** | `CVX-PY-005` |
| **Category** | python |
| **Language** | Python |
| **Framework / platform** | Python 3.10+ (stdlib only) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Runs commands as an argument list (never `shell=True`), with timeout, captured output and a typed result.

## File list
- `safe_subprocess.py`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```python
from safe_subprocess import run
r = run(["git", "status", "--short"], timeout=10)
print(r.ok, r.stdout)
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
None known beyond the notes in the source.

## Security considerations
Never build the argument list by concatenating untrusted input into a single string. Validate untrusted values (e.g. allow-list) before passing them as arguments.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
