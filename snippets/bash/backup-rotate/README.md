# Backup with Rotation

| Field | Value |
|---|---|
| **ID** | `CVX-BASH-001` |
| **Category** | bash |
| **Language** | Bash |
| **Framework / platform** | Bash 4+, tar |
| **Difficulty** | Intermediate |
| **Version** | 1.0.0 |

## Description
Creates a timestamped `tar.gz` of a directory and keeps only the newest N archives. Strict mode and quoting throughout.

## File list
- `backup-rotate.sh`

## Dependencies
- None (zero dependencies)

## Installation
Copy the file(s) above into your project (copy/paste works - each file is self-contained). CDN availability below.

## Usage
```bash
./backup-rotate.sh ~/projects ~/backups 7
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
