# Prompt: write Playwright tests

This prompt intentionally has no separate copy-paste block — the actual prompt already
lives next to the standard it enforces, at
[`docs/quality/UI_TESTING_PROMPT.md`](../quality/UI_TESTING_PROMPT.md). Use it whenever
you've shipped a new route, wired a new component into a page, or changed a screen's
behaviour and need e2e coverage generated or refreshed.

## Why this points elsewhere instead of duplicating it

`docs/quality/UI_TESTING_PROMPT.md` is paired 1:1 with
[`docs/quality/PLAYWRIGHT_STANDARD.md`](../quality/PLAYWRIGHT_STANDARD.md) — the
prompt enforces exactly the rules the standard defines (locator preference, web-first
assertions, the empty/loading/error/success/keyboard/CTA/visual coverage checklist).
Keeping one copy next to the standard it drives means the two can never drift apart;
copying its contents into this library too would just be a second place to forget to
update.

## When to reach for it

- You added or changed a route (see `create-new-page.md`,
  `create-landing-page.md`, `create-dashboard-page.md`, `create-settings-page.md`,
  `create-auth-flow.md`) and need its spec written.
- An existing spec no longer reflects the screen's real markup/behaviour after a UI
  change.
- You're doing a `run-ui-audit.md` or `design-system-review.md` pass and find a screen
  with no e2e coverage at all.

## Definition of done

Whatever `docs/quality/UI_TESTING_PROMPT.md`'s own output section specifies: the spec
file, a state-coverage report (states covered vs. deliberately skipped, with reasons),
and `pnpm test:e2e` green on both `desktop-chromium` and `mobile-chromium`.
