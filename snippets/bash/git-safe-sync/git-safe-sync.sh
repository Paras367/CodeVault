#!/usr/bin/env bash
# CVX-GIT-003 | safe fast-forward sync
set -euo pipefail
branch="${1:-$(git rev-parse --abbrev-ref HEAD)}"
if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "Uncommitted changes present. Commit or stash first." >&2; exit 1
fi
git fetch --prune origin
echo "Incoming commits on origin/$branch:"
git --no-pager log --oneline "HEAD..origin/$branch" || true
git merge --ff-only "origin/$branch"
echo "Up to date."
