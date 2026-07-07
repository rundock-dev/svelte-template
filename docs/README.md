# Documentation

Guides for working in and extending `svelte-template`. Each doc covers one concern;
grouped below by area. Read this page as a map, not a manual — jump straight to the
doc you need.

## Read this first

[`docs/ui/UI_AGENT_BOOTSTRAP.md`](ui/UI_AGENT_BOOTSTRAP.md) — the checklist every UI
change starts from, before touching a single `.svelte` file. It links to the rest of
the `ui/` docs in the order they matter.

## UI (`docs/ui/`)

| Doc                                               | Covers                                                                                       |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [UI_AGENT_BOOTSTRAP.md](ui/UI_AGENT_BOOTSTRAP.md) | Mandatory reading order before any UI change — start here.                                   |
| [DESIGN_TOKENS.md](ui/DESIGN_TOKENS.md)           | Every colour/radius/shadow/motion/z-index/container token, what it's for.                    |
| [TAILWIND_RULES.md](ui/TAILWIND_RULES.md)         | The hard class-writing rules — semantic tokens only, no arbitrary values, `cn()` convention. |
| [TAILWIND_USAGE.md](ui/TAILWIND_USAGE.md)         | The v4 CSS-first pipeline mechanics: `@theme`, dark mode, installed plugins.                 |
| [COMPONENT_RULES.md](ui/COMPONENT_RULES.md)       | The component contract every file in `src/lib/components/` follows.                          |
| [LAYOUT_PATTERNS.md](ui/LAYOUT_PATTERNS.md)       | Page-level composition patterns built from the layout primitives.                            |
| [RESPONSIVE_RULES.md](ui/RESPONSIVE_RULES.md)     | Mobile-first rules and the breakpoint scale, and how they're tested.                         |
| [setup/](ui/setup/)                               | The design-discovery prompt chain (01→04) for regenerating tokens/rules from a brand brief.  |

## Quality (`docs/quality/`)

| Doc                                                            | Covers                                                                          |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [TYPESCRIPT_STANDARD.md](quality/TYPESCRIPT_STANDARD.md)       | Strict mode, no `any`, typed `load`/`Actions`, zod at every boundary.           |
| [ACCESSIBILITY_STANDARD.md](quality/ACCESSIBILITY_STANDARD.md) | WCAG 2.2 AA target: semantic HTML, keyboard, focus, ARIA, contrast.             |
| [PLAYWRIGHT_STANDARD.md](quality/PLAYWRIGHT_STANDARD.md)       | How the e2e suite runs, the coverage checklist, locator rules.                  |
| [UI_TESTING_PROMPT.md](quality/UI_TESTING_PROMPT.md)           | The copy-paste prompt for generating/refreshing a screen's Playwright coverage. |
| [PERFORMANCE_STANDARD.md](quality/PERFORMANCE_STANDARD.md)     | Images, bundle weight, SSR-first, Core Web Vitals.                              |

## Architecture (`docs/architecture/`)

| Doc                                                         | Covers                                                                                  |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [SVELTEKIT_STANDARD.md](architecture/SVELTEKIT_STANDARD.md) | Route groups, layouts, loading, actions, hooks, server boundaries.                      |
| [STATE_MANAGEMENT.md](architecture/STATE_MANAGEMENT.md)     | Where state lives, from local `$state` up to the shared runes store.                    |
| [FORMS_STANDARD.md](architecture/FORMS_STANDARD.md)         | Native forms + SvelteKit actions + progressive enhancement; server-side zod validation. |
| [API_DATA_STANDARD.md](architecture/API_DATA_STANDARD.md)   | The typed fetch wrapper and loading/empty/error state conventions.                      |
| [ERROR_HANDLING.md](architecture/ERROR_HANDLING.md)         | The `App.Error` contract — technical detail stays server-side.                          |

## Testing (`docs/testing/`)

| Doc                                                          | Covers                                                               |
| ------------------------------------------------------------ | -------------------------------------------------------------------- |
| [TESTING_STRATEGY.md](testing/TESTING_STRATEGY.md)           | The testing pyramid and where a new test belongs.                    |
| [UNIT_TESTING.md](testing/UNIT_TESTING.md)                   | Vitest — node-only tests for pure logic.                             |
| [E2E_TESTING.md](testing/E2E_TESTING.md)                     | Practical guide to writing/running Playwright specs.                 |
| [ACCESSIBILITY_TESTING.md](testing/ACCESSIBILITY_TESTING.md) | Proving the accessibility standard holds, in Playwright.             |
| [VISUAL_TESTING.md](testing/VISUAL_TESTING.md)               | Screenshot testing — when to use it and how snapshots are organised. |

## Marketing (`docs/marketing/`)

| Doc                                          | Covers                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| [SEO_STANDARD.md](marketing/SEO_STANDARD.md) | The `Seo` component contract — title, description, canonical, OG/Twitter. |
| [examples/](marketing/examples/)             | Full per-page compositions: homepage, pricing, feature, comparison, docs. |

## Security (`docs/security/`)

| Doc                                                                     | Covers                                                                                         |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [FRONTEND_SECURITY_STANDARD.md](security/FRONTEND_SECURITY_STANDARD.md) | Trust boundaries: secrets, headers, cookies, auth — every page/load/action must respect these. |

## Architecture Decision Records (`docs/adr/`)

| Doc                                                                         | Covers                                                                                                     |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| [README.md](adr/README.md)                                                  | What an ADR is, when to write one, numbering and lifecycle.                                                |
| [template.md](adr/template.md)                                              | The ADR template — copy this to start a new one.                                                           |
| [0001](adr/0001-use-sveltekit.md)–[0004](adr/0004-use-typescript-strict.md) | The four foundational decisions: SvelteKit + runes, Tailwind design tokens, Playwright, TypeScript strict. |

## Prompt library (`docs/prompts/`)

| Doc                            | Covers                                         |
| ------------------------------ | ---------------------------------------------- |
| [README.md](prompts/README.md) | Index of every task prompt and how to use one. |

17 ready-to-paste prompts for common tasks — new pages, new components, rebrands,
landing/dashboard/settings/auth pages, Playwright generation and fixes, and the audit/
review prompts (accessibility, responsive, refactor, design-system, SEO, performance,
release). See [`prompts/README.md`](prompts/README.md) for the full index.

## Migrations (`docs/migrations/`)

| Doc                               | Covers                                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| [README.md](migrations/README.md) | How template version upgrades are documented and adopted downstream, keyed off `template.json`. |
