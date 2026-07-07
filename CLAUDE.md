# CLAUDE.md — Guidance for Claude Code

Project guide for Claude Code in this repository. Read it before making changes.
Companion files sit alongside it: **AGENTS.md** (vendor-neutral mirror), **AI_RULES.md**
(hard do/don't), **AI_BOOTSTRAP.md** (reading order + request lifecycle),
**AI_REVIEW_CHECKLIST.md** (pre-completion checklist), **AI_PROJECT_STRUCTURE.md** (where
code belongs). Deeper reference lives under `docs/` (start at `docs/README.md`).

## What this repo is

A production-grade **SvelteKit frontend template** — the starting point for new
Svelte/SvelteKit projects. It ships almost no business logic. Instead it provides a
semantic **design-token system**, a library of typed accessible **components**, opinionated
**conventions**, **docs**, a **prompt library**, and **Playwright** wired by default.

Stack: **SvelteKit 2 · Svelte 5 (runes) · TypeScript (strict) · Tailwind v4 (CSS-first) ·
Vitest · Playwright · pnpm**. Sanctioned libraries: `bits-ui`, `@lucide/svelte`,
`mode-watcher`, `tailwind-variants`, `zod`.

## Core philosophy

- **Design-system first.** Every colour, radius, shadow, z-index, and motion value is a
  semantic token in `src/app.css`. Components consume tokens — never raw values.
- **Explicit over magic.** Typed props, typed loads, typed actions. No `any`.
- **Dumb primitives.** UI components render and emit; they never fetch or hold business logic.
- **Accessible by default.** Semantic HTML, keyboard support, visible focus, `bits-ui` for
  anything with focus-trap/menu semantics.
- **Progressive enhancement.** Native forms + SvelteKit actions; `use:enhance` on top.
- **Tests are part of the work.** If UI changed, Playwright changed too.

## Before you touch UI — READ FIRST

This is mandatory. In order:

1. `docs/ui/UI_AGENT_BOOTSTRAP.md` — the checklist
2. `docs/ui/DESIGN_TOKENS.md` — the tokens you may use
3. `docs/ui/TAILWIND_RULES.md` — semantic-tokens-only rules
4. `docs/ui/COMPONENT_RULES.md` — the component contract
5. `docs/ui/LAYOUT_PATTERNS.md` — page patterns
6. `docs/quality/PLAYWRIGHT_STANDARD.md` and `docs/quality/TYPESCRIPT_STANDARD.md`

## Project structure (the map)

| Path                               | Holds                                                                                   |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| `src/app.css`                      | **Design tokens** (colours, radius, shadow, z, motion) — the only place raw values live |
| `src/lib/components/ui/`           | UI primitives (Button, Input, Dialog, Table, …)                                         |
| `src/lib/components/layout/`       | Structure (AppShell, Sidebar, Topbar, Container, Grid, …)                               |
| `src/lib/components/marketing/`    | Marketing sections (Hero, PricingSection, FAQSection, …)                                |
| `src/lib/components/forms/`        | Accessible form wiring (FormField, FormError, SubmitButton)                             |
| `src/lib/components/feedback/`     | State placeholders (Empty/Loading/Error/Success)                                        |
| `src/lib/components/data-display/` | Data UI (MetricCard, DataTable, Timeline, …)                                            |
| `src/lib/components/Seo.svelte`    | `<head>` metadata helper                                                                |
| `src/lib/utils/`                   | Pure, framework-agnostic helpers (`cn`, formatters)                                     |
| `src/lib/server/`                  | **Server-only** code (never imported by client)                                         |
| `src/routes/(marketing)/`          | Public pages                                                                            |
| `src/routes/(app)/`                | Authenticated app (guarded in `(app)/+layout.server.ts`)                                |
| `src/routes/(auth)/`               | Login / signup / reset (form actions + zod)                                             |
| `src/hooks.server.ts`              | Security headers + user-safe error handling                                             |
| `tests/e2e/`                       | Playwright specs (desktop + mobile)                                                     |
| `tests/unit/` · `src/**/*.spec.ts` | Vitest unit tests                                                                       |
| `docs/`                            | Standards, patterns, prompt library, ADRs                                               |

Full detail: **AI_PROJECT_STRUCTURE.md**.

## How to add a new component

1. Read `docs/ui/COMPONENT_RULES.md`.
2. Single-file primitive → `PascalCase.svelte` in the right category. Compound (multiple
   parts) → a lowercase folder + `index.ts` (copy `ui/card/`). Interactive (menu, dialog,
   tabs, tooltip, select, switch, checkbox, radio) → wrap `bits-ui` (copy `ui/Switch.svelte`).
3. Semantic tokens only; merge a `class?` prop last with `cn()`; type props as
   `interface Props extends Omit<HTMLxAttributes, 'class'>`.
4. Export it from the category barrel (`index.ts`).
5. If it's user-facing, cover it in Playwright.

## How to add a new page

1. Put it in the right route group: `(marketing)` / `(app)` / `(auth)`.
2. `+page.svelte` = composition only. Extract logic to `$lib`; data to `+page(.server).ts`.
3. Start with `<Seo title description />`. One `<h1>` per page.
4. Internal links use `resolve()` from `$app/paths` — **ESLint enforces this**.
5. Add/refresh Playwright coverage (both viewports, key states).
6. Run **AI_REVIEW_CHECKLIST.md** before declaring done.

## Forbidden (refuse to introduce)

Raw Tailwind colours (`bg-blue-500`) · hex/arbitrary values (`h-[37px]`, `bg-[#fff]`) ·
one-off shadows/radius/spacing · `any` · `@ts-ignore` · `export let` · `on:click` ·
`<slot>` (use snippets) · business logic or `fetch` inside UI primitives · API calls in
components · untyped `load`/actions · leaking secrets to the client · desktop-only layouts ·
click-only interactions · hardcoded internal routes (use `resolve()`) · finishing UI work
without Playwright. Full list in **AI_RULES.md**.

## Commands

Prefer the pnpm scripts (or `make <target>`):

| Task                    | Script                                     |
| ----------------------- | ------------------------------------------ |
| Setup (deps + browsers) | `./scripts/setup.sh` / `make setup`        |
| Dev server              | `pnpm dev`                                 |
| Typecheck               | `pnpm typecheck`                           |
| Lint                    | `pnpm lint`                                |
| Format                  | `pnpm format`                              |
| Unit tests              | `pnpm test:unit`                           |
| E2E (desktop+mobile)    | `pnpm test:e2e` (`:ui` `:headed` `:debug`) |
| Build                   | `pnpm build`                               |
| Full local gate         | `pnpm validate`                            |

## Where to look next

- `docs/README.md` — index of every standard, pattern, and prompt.
- **AI_PROJECT_STRUCTURE.md** — where each kind of code belongs.
- **AI_RULES.md** — the hard rules.
