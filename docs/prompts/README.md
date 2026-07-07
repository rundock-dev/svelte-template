# Prompt library

Reusable, copy-paste prompt blocks for driving an AI coding agent through common tasks
in this SvelteKit template. Each prompt encodes the conventions this repo already
enforces — design tokens, component rules, TypeScript strictness, Playwright coverage —
so an agent stays inside the guardrails instead of reinventing them per task.

## How to use

1. Open the prompt that matches your task.
2. Copy the block under the `---` into your agent session.
3. Fill in every `<placeholder>` with the specifics of your task.
4. Let the agent read the docs it's told to read _before_ it writes any code — every
   prompt names them up front.
5. Don't skip the "Definition of done" checklist to save time — it's the same bar a
   human reviewer would hold the change to.

These prompts assume the agent can read the repository, starting with
[`docs/ui/UI_AGENT_BOOTSTRAP.md`](../ui/UI_AGENT_BOOTSTRAP.md) — the entry point every
prompt below points back to. They are guidance, not a substitute for review: run
`pnpm validate` and read the diff before merging regardless of what the agent reports.

## Index

| Prompt                                                   | Use it when you want to…                                                        |
| -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [create-new-page.md](create-new-page.md)                 | Add a new route in the right route group, wired up with layout, SEO, and tests. |
| [create-new-component.md](create-new-component.md)       | Add a new UI primitive or compound component to `src/lib/components`.           |
| [create-design-tokens.md](create-design-tokens.md)       | Rebrand or extend the design-token set in `src/app.css`.                        |
| [create-landing-page.md](create-landing-page.md)         | Build a marketing page under `(marketing)`.                                     |
| [create-dashboard-page.md](create-dashboard-page.md)     | Build an authenticated data page under `(app)`.                                 |
| [create-settings-page.md](create-settings-page.md)       | Build a forms-heavy settings/preferences page under `(app)`.                    |
| [create-auth-flow.md](create-auth-flow.md)               | Build login/signup/reset pages under `(auth)`.                                  |
| [write-playwright-tests.md](write-playwright-tests.md)   | Generate or refresh e2e coverage for a screen you changed.                      |
| [run-ui-audit.md](run-ui-audit.md)                       | Sweep the whole UI for token/convention violations.                             |
| [fix-playwright-failures.md](fix-playwright-failures.md) | Diagnose and fix a failing or flaky Playwright spec.                            |
| [accessibility-review.md](accessibility-review.md)       | Audit a page or component against the accessibility standard.                   |
| [responsive-review.md](responsive-review.md)             | Audit a page across breakpoints and the desktop/mobile Playwright projects.     |
| [refactor-ui.md](refactor-ui.md)                         | Restructure UI code without changing behaviour.                                 |
| [design-system-review.md](design-system-review.md)       | Audit components for consistency with the exemplar patterns.                    |
| [seo-page-review.md](seo-page-review.md)                 | Audit a public route's `<Seo>` usage and metadata.                              |
| [performance-review.md](performance-review.md)           | Investigate and improve bundle size, images, and Core Web Vitals.               |
| [release-review.md](release-review.md)                   | Cut a release: validate, version, and document upgrade impact.                  |

Architectural decisions that come out of any of these prompts (a new convention, a
rejected alternative worth recording) belong in an ADR — see
[`docs/adr/README.md`](../adr/README.md).
