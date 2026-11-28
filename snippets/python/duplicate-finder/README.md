# Duplicate File Finder (hash-based)

| Field | Value |
|---|---|
| **ID** | `CVX-PY-002` |
| **Category** | python |
| **Language** | Python |
| **Framework / platform** | Python 3.10+ (stdlib only) |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Finds duplicate files by size first, then SHA-256 of chunks. Read-only: reports duplicates, never deletes.

## File list
- `duplicate-finder.py`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```bash
python duplicate-finder.py ~/Pictures --min-size 1024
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
