# Prompt: generate/refresh Playwright coverage for a changed screen

Copy the block below, fill in the placeholders, and run it after any UI change — new
route, new component wired into a page, or a behavioural edit to an existing screen.
Pairs with `PLAYWRIGHT_STANDARD.md` (the rules this prompt enforces) and
`ACCESSIBILITY_STANDARD.md` (the a11y checks it drives).

---

You are writing/updating Playwright e2e coverage for a SvelteKit screen in this repo.
Read `docs/quality/PLAYWRIGHT_STANDARD.md` first — follow its locator rules, web-first
assertions, and coverage checklist exactly.

## Inputs

- **Route:** `<path, e.g. /contact or /(app)/dashboard>`
- **What changed:** `<one paragraph — new form, new empty state, restyled card, new CTA, etc.>`
- **Existing spec (if any):** `<tests/e2e/<name>.spec.ts, or "none — new screen">`

## What to do

1. Open the route's `.svelte` file(s) and read the actual markup — do not guess
   accessible names or roles. Every locator you write must match a role/label/text
   that really exists in the rendered output.
2. If a `+page.server.ts`/`+page.ts` load or a form `action` backs this screen, read it
   too — you need to know what triggers the loading/error/success states you're
   about to test.
3. Write or update `tests/e2e/<screen-name>.spec.ts` covering, in this order (skip a
   line only if the screen genuinely has no such state, and say so in the report):
   - Empty state (no data / nothing entered yet)
   - Loading state (if any fetch/action has visible latency — a spinner, a disabled
     button with `aria-busy`)
   - Error state (failed fetch, failed validation, server `fail()` response)
   - Success state (happy path, including any toast/confirmation)
   - Keyboard navigation (tab order, `Enter`/`Space` activation, `Escape` on any
     overlay, focus visible throughout)
   - Every form on the screen (required-field validation, submit disabled while
     invalid/pending, success message reachable via `getByRole`)
   - Route navigation (every link/CTA that navigates lands where it claims to)
   - The screen's primary CTA, tested explicitly and independent of the broader
     render test
   - A visual check (`toHaveScreenshot`) if the screen is layout/design-sensitive
     (marketing pages, dashboards) — skip it for screens where only logic matters
4. Use `getByRole`/`getByLabel`/`getByText` locators only — no CSS class or DOM-shape
   selectors. Use web-first `expect(locator)...` assertions, never manual
   `waitForTimeout`.
5. The spec runs against both `desktop-chromium` and `mobile-chromium` automatically
   (see `playwright.config.ts`) — do not duplicate the file per viewport. Only add a
   viewport-specific branch (`test.skip(({ isMobile }) => ...)`) if the behaviour is
   genuinely different on mobile (e.g. a hamburger menu that doesn't exist on desktop).
6. Run `pnpm test:e2e` (or `pnpm test:e2e:ui` while iterating) and get it green before
   reporting done.

## Output

1. The spec file (created or diffed), full path.
2. A short test report:

   ```
   Route: /contact
   States covered: empty, error, success, keyboard, form validation, CTA, visual
   States skipped: loading (no async latency on this screen)
   Result: 6 passed, 0 failed (desktop-chromium + mobile-chromium)
   ```

3. Any accessible-name/role you had to fix in the component itself to make it
   testable (e.g. added an `aria-label` because a button had only an icon) — flag it,
   don't silently patch it into the test with a brittle selector instead.

Do not report UI work as complete without this test report. A UI change with no
Playwright coverage, or with coverage that only exercises the happy path, is not done.
