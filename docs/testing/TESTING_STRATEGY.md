# Testing Strategy

How this template is tested, and where a test for new code should live.

## The pyramid

Two real layers, one optional add-on:

| Layer                  | Tool                                       | What it proves                                                                       | Speed                    |
| ---------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------ |
| **Unit**               | Vitest (`node` environment)                | Pure logic is correct: utils, formatters, validation schemas                         | Milliseconds, no browser |
| **E2E / behaviour**    | Playwright (desktop + mobile, prod build)  | The app actually works for a user: renders, navigates, submits, is keyboard-operable | Seconds, real Chromium   |
| _Component (optional)_ | Vitest + `@testing-library/svelte` + jsdom | A single component's props/events in isolation                                       | Off by default           |

There's no dedicated "integration" layer — SvelteKit route + component + browser
behaviour is exactly what Playwright already exercises end-to-end against the prod
build. A middle layer would just re-test the same code against a fake DOM instead of
a real one.

## Why component tests are optional, not default

`vite.config.ts` already reserves the naming (`src/**/*.svelte.{test,spec}.ts` is
excluded from the `unit` Vitest project) but ships no jsdom/testing-library — see
[UNIT_TESTING.md](UNIT_TESTING.md#optional-component-testing-add-on). Reason: every
component under `src/lib/components/ui` is dumb — props in, events out, no `fetch`, no
business logic (see the component conventions). Its behaviour only means anything once
it's mounted in a real page and driven by a real browser, and Playwright already does
that for every screen the component appears on (`docs/quality/UI_TESTING_PROMPT.md`
enforces it per screen). A jsdom component test would assert the same
click-fires-callback logic a second time, in a fake DOM, for the cost of a second test
runner and mocking style — with no extra confidence to show for it. Add the layer only
when a component gets complex enough to need many prop-permutation tests that would be
noisy to drive through a full page (e.g. a data table with many column configs).

## The rule: UI changed → e2e changed

There's no component-test safety net underneath the UI, so this is the one rule that
actually catches regressions: any change to markup, a route, or component behaviour
ships with an updated `tests/e2e/*.spec.ts`. Exact coverage checklist:
`docs/quality/PLAYWRIGHT_STANDARD.md`. Prompt that generates/refreshes it:
`docs/quality/UI_TESTING_PROMPT.md`. "It looks right in the browser" is not a test
report.

## Coverage philosophy

Test **behaviour and states**, not implementation:

- Assert on what a user or screen reader perceives — rendered text, role, `aria-*`
  state, URL, focus — never a Tailwind class string, a CSS selector, or a component's
  internal variable name.
- Cover states, not just the happy path: empty, loading, error, success, disabled,
  keyboard-focused. "The button renders" and "the button submits, shows a busy state,
  and reports success" are different claims — test the second one.
- Pure functions get exhaustive input coverage in Vitest (cheap, no browser). The same
  logic surfacing in the UI gets one Playwright check that it's _wired up_, not a
  re-proof of every branch.
- Don't test the framework. Svelte reactivity, SvelteKit routing, and bits-ui's
  focus-trap all have their own test suites — assert on the outcome in _your_ code,
  not on Svelte/bits-ui working correctly.

## What to test where

| Code kind                         | Example                               | Test kind                                      | Location                                   |
| --------------------------------- | ------------------------------------- | ---------------------------------------------- | ------------------------------------------ |
| Pure util / formatter             | `src/lib/utils/format.ts`             | Vitest unit                                    | `src/lib/utils/format.spec.ts`             |
| Validation schema (zod)           | a `src/lib/schemas/*.ts` parser       | Vitest unit                                    | colocated `*.spec.ts`                      |
| UI primitive                      | `src/lib/components/ui/Button.svelte` | Playwright, via a page that renders it         | `tests/e2e/*.spec.ts`                      |
| Route / page behaviour            | `src/routes/**/+page.svelte`          | Playwright                                     | `tests/e2e/<route>.spec.ts`                |
| Form + server action              | `+page.server.ts` `actions`           | Playwright (validation/success/failure states) | `tests/e2e/<route>.spec.ts`                |
| Visual/layout regression          | marketing hero, dashboard shell       | Playwright `toHaveScreenshot`                  | `tests/e2e/*.spec.ts` → `__screenshots__/` |
| Keyboard/a11y behaviour           | dialogs, menus, forms                 | Playwright keyboard walkthroughs               | `tests/e2e/*.spec.ts`                      |
| Complex isolated component (rare) | many prop permutations                | Vitest + testing-library (opt-in)              | `src/**/*.svelte.spec.ts`                  |

## Docs in this folder

- [UNIT_TESTING.md](UNIT_TESTING.md) — Vitest conventions, `expect.requireAssertions`, worked example.
- [E2E_TESTING.md](E2E_TESTING.md) — writing/running Playwright specs, locators, scripts.
- [VISUAL_TESTING.md](VISUAL_TESTING.md) — screenshot baselines, masking, stability.
- [ACCESSIBILITY_TESTING.md](ACCESSIBILITY_TESTING.md) — keyboard walkthroughs, roles, axe.

Rules these docs enforce live in `docs/quality/PLAYWRIGHT_STANDARD.md` and
`docs/quality/ACCESSIBILITY_STANDARD.md` — this folder is the "how," those are the
"what."
