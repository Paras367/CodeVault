#!/usr/bin/env bash
# CVX-BASH-001 | backup + rotate
set -euo pipefail
src="${1:?usage: $0 <source-dir> <backup-dir> [keep=7]}"
dest="${2:?usage: $0 <source-dir> <backup-dir> [keep=7]}"
keep="${3:-7}"
[[ -d "$src" ]] || { echo "Source not found: $src" >&2; exit 1; }
mkdir -p "$dest"
name="$(basename "$(realpath "$src")")"
archive="$dest/${name}-$(date +%Y%m%d-%H%M%S).tar.gz"
tar -czf "$archive" -C "$(dirname "$(realpath "$src")")" "$name"
echo "Created $archive"
# remove everything but the newest $keep archives for this name
ls -1t "$dest/${name}-"*.tar.gz 2>/dev/null | tail -n +"$((keep + 1))" | while IFS= read -r old; do rm -- "$old"; echo "Removed $old"; done
