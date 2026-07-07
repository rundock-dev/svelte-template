#!/usr/bin/env bash
# One-command bootstrap: install dependencies and Playwright browsers, then
# print next steps. Safe to re-run.
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v pnpm >/dev/null 2>&1; then
	echo "pnpm is required. Install it: https://pnpm.io/installation (or 'corepack enable')." >&2
	exit 1
fi

echo "→ Installing dependencies…"
pnpm install

echo "→ Installing Playwright browsers (chromium)…"
pnpm exec playwright install chromium

if [ ! -f .env ] && [ -f .env.example ]; then
	cp .env.example .env
	echo "→ Created .env from .env.example (edit it before running against real services)."
fi

cat <<'EOF'

✓ Setup complete. Next:
    pnpm run dev        # start the dev server
    pnpm run validate   # typecheck + lint + unit tests + build
    pnpm run test:e2e   # Playwright (desktop + mobile)

New here? Read docs/README.md, then docs/ui/UI_AGENT_BOOTSTRAP.md before touching UI.
EOF
