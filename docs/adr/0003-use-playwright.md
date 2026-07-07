# 0003. Use Playwright for e2e, desktop + mobile, against the prod build

- **Status:** Accepted
- **Date:** 2026-07-07
- **Deciders:** Template maintainers

## Context

Vitest is configured for node-only unit tests (`src/**/*.{test,spec}.ts`) — it never
renders a Svelte component or drives a browser, so it cannot prove a page or component
actually works for a user. This template also targets both desktop and mobile
viewports as first-class, and is meant to be extended largely by AI coding agents,
which need a test suite they can _run themselves_ to self-verify a change rather than
eyeballing a screenshot.

We needed an e2e tool, a decision on which viewport classes to cover by default, and a
decision on whether tests should run against the dev server (fast, but hides SSR/
hydration/adapter issues) or the production build (slower, but the only build that
actually ships).

## Decision

We will use **Playwright** as the primary behavioural test layer, with two properties
that are not optional per-spec:

- **Desktop + mobile by default.** `playwright.config.ts` defines two projects,
  `desktop-chromium` (`Desktop Chrome`) and `mobile-chromium` (`Pixel 7`). Every spec
  in `tests/e2e/*.spec.ts` runs against both automatically — a spec is not duplicated
  per viewport; `test.skip(({ isMobile }) => …)` is the exception for genuinely
  viewport-specific behaviour, not the norm.
- **Runs against the production build.** `webServer` runs `pnpm run build && pnpm run
preview` on port 4173, not `vite dev`. This deliberately catches SSR/hydration bugs
  and adapter quirks that a dev server's HMR papers over.
- **Locators query the accessibility tree, not the DOM shape** — `getByRole`,
  `getByLabel`, `getByText` are the default; CSS class and DOM-position selectors are
  forbidden (see `docs/quality/PLAYWRIGHT_STANDARD.md`). This also means a locator
  that can't be written this way is usually an accessibility bug, not a testing
  problem.
- Screenshots (`toHaveScreenshot`) are reserved for layout-sensitive screens, snapshotted
  per-project via `snapshotPathTemplate` so desktop/mobile never clash — not applied to
  every screen, to avoid an unmaintainable wall of screenshot diffs.
- **The rule that follows from all of this:** a UI change without a corresponding
  `tests/e2e` update is not done. This is enforced as a review gate, not a suggestion.

## Consequences

**Positive**

- Confidence extends past "it typechecks" to "it renders and works," including for the
  exact build artefact that ships, on the exact viewport classes users have.
- One spec file gives both desktop and mobile coverage with no duplication effort.
- Accessible locators double as a continuous accessibility check — an interactive
  element that can't be found by role/label usually needs an accessibility fix, not a
  test workaround.
- An AI agent working in this repo has a deterministic, runnable pass/fail signal for
  UI work, closing the loop without needing a human to eyeball a screenshot.

**Negative / trade-offs**

- Slower feedback loop than a dev-server-backed suite — a full production build runs
  before every `pnpm test:e2e`. Mitigated locally by `reuseExistingServer` (CI always
  builds fresh) and by `test:e2e:ui`/`test:e2e:headed`/`test:e2e:debug` for fast
  iteration on a single spec.
- Every UI-touching PR now has a testing obligation attached — a discipline cost, not
  just a tooling one.
- Visual snapshot tests are the highest-maintenance assertion type in the suite and
  need deliberate curation (which screens get one) to avoid becoming noise.

**Neutral / follow-ups**

- CI runs a stricter mode (`forbidOnly`, 2 retries, single worker, GitHub + HTML
  reporters) than local development (list reporter, no forced retries) — see
  `playwright.config.ts`.
- `docs/quality/UI_TESTING_PROMPT.md` is the canonical prompt for generating this
  coverage for a given screen; `docs/prompts/write-playwright-tests.md` points to it
  rather than duplicating it.

## Alternatives considered

- **Cypress.** Mature, widely used e2e tool. Rejected: no equally clean first-class
  multi-project desktop/mobile-emulation matrix, and historically weaker
  parallelization/sharding story than Playwright's built-in project model.
- **Testing Library + jsdom only.** Fast, no real browser needed. Rejected: jsdom
  doesn't execute real layout, real SSR/hydration, or real browser APIs — it would
  systematically miss the exact bug class (hydration mismatches, adapter behaviour)
  this decision is aimed at catching.
- **Manual QA before each release.** No tooling investment. Rejected: doesn't scale,
  isn't repeatable, and gives an AI agent nothing it can run to verify its own change.
