# `tests/`

**Purpose:** the two test layers — unit (Vitest) and e2e (Playwright).

| Folder  | Tool       | For                                                            |
| ------- | ---------- | -------------------------------------------------------------- |
| `unit/` | Vitest     | Pure functions with no DOM (`$lib/utils`, formatters, schemas) |
| `e2e/`  | Playwright | Real browser flows — every user-facing screen/state            |

**Allowed here:** `tests/unit/*.spec.ts` for framework-agnostic logic; `tests/e2e/*.spec.ts`
for full-page flows, one file per screen or flow. Every spec in `e2e/` runs against both
`desktop-chromium` and `mobile-chromium` automatically — don't hand-write per-viewport
duplicates.

**Not allowed here:** DOM/component tests (this template doesn't use a component-testing
layer — coverage of rendered UI goes through Playwright instead); e2e specs outside
`tests/e2e/` (`playwright.config.ts` only picks up that folder).

**Naming:** `kebab-case.spec.ts`, named after the screen/flow/module under test.

**Example:**

```bash
pnpm test:unit   # vitest run
pnpm test:e2e    # playwright test (desktop + mobile)
pnpm test        # both
```

Coverage checklist and locator rules: `docs/quality/PLAYWRIGHT_STANDARD.md`. How-to guides:
`docs/testing/UNIT_TESTING.md`, `docs/testing/E2E_TESTING.md`.
