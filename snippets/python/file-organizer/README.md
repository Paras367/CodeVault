# File Organizer CLI

| Field | Value |
|---|---|
| **ID** | `CVX-PY-001` |
| **Category** | python |
| **Language** | Python |
| **Framework / platform** | Python 3.10+ (stdlib only) |
| **Difficulty** | Beginner |
| **Version** | 1.0.0 |

## Description
Sorts files in a folder into Images/Videos/Docs/Archives/Code/Other subfolders. Dry-run by default; never overwrites (adds a numeric suffix).

## File list
- `file-organizer.py`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```bash
python file-organizer.py ~/Downloads            # preview only
python file-organizer.py ~/Downloads --apply    # actually move
```

## Configuration & customization
See the top-of-file comments / CSS variables.

## Compatibility
Evergreen browsers / Node 20+ / Python 3.10+ as applicable.

## Limitations
Only top-level files; does not recurse. Cross-device moves copy then delete.

## CDN availability
No. Needs local install or a bundler (see Installation).

## Copy / paste
Every file in this folder is complete and can be pasted as-is. License: MIT (original code).
