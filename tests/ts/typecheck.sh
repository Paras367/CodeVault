#!/usr/bin/env bash
# Strict type-check of the dependency-free TypeScript snippets. Needs: npm i -D typescript
set -euo pipefail
cd "$(dirname "$0")/../.."
TSC="${TSC:-./node_modules/.bin/tsc}"
[[ -x "$TSC" ]] || TSC="$(command -v tsc || true)"
[[ -n "$TSC" ]] || { echo "tsc not found: SKIPPED" >&2; exit 2; }
"$TSC" --noEmit --strict --target ES2022 --module ESNext --moduleResolution Bundler --lib ES2022,DOM \
  snippets/typescript/result-pattern/result-pattern.ts \
  snippets/typescript/typed-event-emitter/typed-event-emitter.ts \
  snippets/typescript/generic-pagination/generic-pagination.ts \
  snippets/typescript/type-guards-utils/type-guards-utils.ts \
  snippets/ai/conversation-history/conversation-history.ts \
  snippets/database/repository-pattern-ts/repository-pattern.ts
echo "TypeScript strict check OK"
