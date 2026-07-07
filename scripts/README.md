# `scripts/`

**Purpose:** one-command bootstrap for a fresh clone.

**Allowed here:** small, idempotent shell scripts for environment setup — not app logic,
not build steps that already have a `pnpm` script (see the root `package.json`).

**Not allowed here:** anything that duplicates a `pnpm` script (`pnpm build`,
`pnpm test:e2e`, …) — a `scripts/*.sh` file is for what has to happen _before_ those
scripts work (installing dependencies, browsers, `.env`), not a wrapper around them.

**Naming:** `kebab-case.sh`, `set -euo pipefail`, safe to re-run.

**Example:** `setup.sh` — installs pnpm dependencies, installs the Playwright Chromium
browser, copies `.env.example` to `.env` if missing, then prints next-step commands
(`pnpm dev`, `pnpm validate`, `pnpm test:e2e`).

```bash
./scripts/setup.sh   # or: make setup
```
