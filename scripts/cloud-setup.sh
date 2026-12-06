#!/usr/bin/env bash
# Runs when a Claude Code cloud session starts (claude.ai/code). Does nothing on your own computer.
# Gets the project ready to work on: packages, and a local test database with sample data.
# No live keys here: cloud sessions never touch the live database or services.
set -euo pipefail
[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0
cd "$(dirname "$0")/.."
[ -d node_modules ] || npm ci --no-audit --no-fund
if [ ! -f data/vastravibe.db ]; then
  npx tsx scripts/migrate.ts
  npx tsx scripts/seed.ts
fi
echo "Ready: local test database at data/vastravibe.db. Run tests with: npx tsc --noEmit -p . && npx vitest run && npx playwright test"
