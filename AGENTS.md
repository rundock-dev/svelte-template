# AGENTS.md — Guidance for AI coding agents

Vendor-neutral guide for any AI coding agent (Cursor, Codex, Gemini, Windsurf, and
others). It **mirrors CLAUDE.md**; if you are Claude Code, read that instead. Companion
files: **AI_RULES.md**, **AI_BOOTSTRAP.md**, **AI_REVIEW_CHECKLIST.md**,
**AI_PROJECT_STRUCTURE.md**. Deeper reference lives under `docs/` (start at `docs/README.md`).

## What this repo is

A production-grade **SvelteKit frontend template**: a design-token system, a library of
typed accessible components, opinionated conventions, docs, a prompt library, and
Playwright by default. It contains almost no business logic.

Stack: **SvelteKit 2 · Svelte 5 (runes) · TypeScript strict · Tailwind v4 (CSS-first) ·
Vitest · Playwright · pnpm**. Sanctioned libs: `bits-ui`, `@lucide/svelte`, `mode-watcher`,
`tailwind-variants`, `zod`.

## Core philosophy

- **Design-system first** — every visual value is a semantic token in `src/app.css`.
- **Explicit over magic** — typed props, loads, actions; no `any`.
- **Dumb primitives** — components render + emit; no fetch/business logic inside them.
- **Accessible by default** — semantic HTML, keyboard, visible focus, `bits-ui` for overlays.
- **Progressive enhancement** — native forms + actions, `use:enhance` on top.
- **Tests are part of the work** — UI change ⇒ Playwright change.

## Before changing UI (mandatory reading order)

1. `docs/ui/UI_AGENT_BOOTSTRAP.md`
2. `docs/ui/DESIGN_TOKENS.md`
3. `docs/ui/TAILWIND_RULES.md`
4. `docs/ui/COMPONENT_RULES.md`
5. `docs/ui/LAYOUT_PATTERNS.md`
6. `docs/quality/PLAYWRIGHT_STANDARD.md` + `docs/quality/TYPESCRIPT_STANDARD.md`

## Where code belongs

`src/app.css` tokens · `src/lib/components/{ui,layout,marketing,forms,feedback,data-display}/`
· `src/lib/utils/` pure helpers · `src/lib/server/` server-only · `src/routes/(marketing|app|auth)/`
· `tests/e2e/` Playwright · `docs/` standards. Full map in **AI_PROJECT_STRUCTURE.md**.

## Adding a component

Single-file → `PascalCase.svelte`; compound → folder + `index.ts` (copy `ui/card/`);
interactive → wrap `bits-ui` (copy `ui/Switch.svelte`). Semantic tokens only; merge
`class?` last with `cn()`; type props with `Omit<HTMLxAttributes, 'class'>`; export from the
category barrel; add Playwright coverage.

## Adding a page

Right route group; `+page.svelte` = composition only; `<Seo/>` + one `<h1>`; internal links
via `resolve()` (ESLint enforced); update Playwright; run **AI_REVIEW_CHECKLIST.md**.

## Forbidden

Raw Tailwind colours · hex/arbitrary values · one-off shadow/radius/spacing · `any` ·
`@ts-ignore` · `export let` · `on:` directives · `<slot>` · fetch/logic in primitives ·
untyped loads/actions · leaking secrets · desktop-only layouts · click-only interactions ·
hardcoded internal routes · finishing UI without Playwright. Full list in **AI_RULES.md**.

## Commands

`pnpm dev` · `pnpm typecheck` · `pnpm lint` · `pnpm format` · `pnpm test:unit` ·
`pnpm test:e2e` (`:ui` `:headed` `:debug`) · `pnpm build` · `pnpm validate`. Or `make <target>`.
