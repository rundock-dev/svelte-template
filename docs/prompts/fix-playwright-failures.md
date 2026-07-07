# Prompt: fix Playwright failures

Copy the block below to diagnose and fix a failing or flaky Playwright spec. Do not
let it patch the symptom (a longer timeout, a deleted assertion).

---

You are fixing a failing or flaky Playwright spec in this repo. Read
`docs/quality/PLAYWRIGHT_STANDARD.md` first so your fix doesn't reintroduce a pattern
it forbids (CSS-selector locators, `waitForTimeout`, manual polling).

## The failure

- **Spec:** `<tests/e2e/<name>.spec.ts>`
- **Failing on:** `<desktop-chromium | mobile-chromium | both>`
- **Observed:** `<the assertion that fails, or "flaky — fails intermittently">`
- **CI or local:** `<where it was seen>`

## Method — follow in order, do not skip ahead

1. **Reproduce first.** Run the specific spec with `pnpm test:e2e:ui` (fastest
   feedback) or `pnpm test:e2e:debug` for a flaky one you need to step through. Check
   the trace (`trace: 'on-first-retry'` — re-run with `--trace on` if you need one on
   the first attempt) before touching anything.
2. **Classify the failure** — this determines where the fix goes:
   - **The app regressed.** The markup/behaviour genuinely changed and the test is
     correctly catching it → fix the component/route, not the test.
   - **The test rotted.** The screen intentionally changed (new copy, restructured
     markup) and the locator/assertion is stale → update the spec to match the new,
     intentional behaviour.
   - **The test is flaky/timing-dependent.** Passes sometimes, fails sometimes, with
     no app change → the test has a race, not the app. Go to step 4.
   - **Viewport-specific.** Only fails on `mobile-chromium` (or only desktop) → check
     whether the behaviour is genuinely supposed to differ (e.g. a hamburger menu) —
     if so, this needs a `test.skip(({ isMobile }) => ...)` branch, not a fix; if not,
     it's a real responsive bug.
3. **State the root cause in one sentence** before writing any fix.
4. **Fix flakiness at the source, never by waiting longer.** Replace
   `page.waitForTimeout(...)` or a manual poll with a web-first `expect(locator)...`
   assertion (it auto-retries). If the flake is because an element briefly exists in
   two states (e.g. a toast fading in), assert on the state you actually want
   (`toBeVisible()`, `toHaveText(...)`), not on a fixed delay. If the underlying issue
   is the _app_ being non-deterministic (a race in the component itself), fix the
   component — a reliably-timed UI is also a reliably-testable one.
5. **Verify.** Re-run the fixed spec at least 3× locally (`pnpm test:e2e` a few times,
   or use `--repeat-each=3`) if it was flaky, to build confidence it's actually fixed
   and not just passing this once. Then run the full suite: `pnpm test:e2e`.

## Guardrails

- Never "fix" a failure by deleting the assertion, loosening it (`toBeVisible()` →
  `toBeAttached()` when visibility was the actual point), or adding a global timeout
  increase in `playwright.config.ts`.
- Never swap an accessible locator (`getByRole`) for a CSS selector to "make it stop
  failing" — if `getByRole` can't find the element, that's usually a real
  accessibility regression in the component, not a bad test.
- Don't mark a genuinely flaky test `test.skip` as a fix — that's coverage loss
  disguised as a green build.

## Report back with

- The root cause, in plain language.
- Which category it was (app regression / stale test / flaky timing / viewport-specific).
- The diff, and confirmation the full suite (`pnpm test:e2e`) is green on both
  projects, not just the one spec.
