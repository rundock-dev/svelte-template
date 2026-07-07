<h1 align="center">Svelte Engineering Standard</h1>

<p align="center">
  A production-ready <strong>SvelteKit template</strong> — design-system-first,
  TypeScript-first, Tailwind-first, Playwright-first, and built to be extended by
  humans and AI agents for years.
</p>

<p align="center">
  <code>SvelteKit 2</code> · <code>Svelte 5 (runes)</code> · <code>TypeScript strict</code> ·
  <code>Tailwind v4</code> · <code>Vitest</code> · <code>Playwright</code> · <code>pnpm</code>
</p>

---

This is a **GitHub template repository**, not a demo app. It ships almost no business
logic. Instead it gives you a semantic **design-token system**, a library of typed,
accessible **components**, opinionated **conventions**, thorough **docs**, an AI **prompt
library**, and **end-to-end tests** wired by default — so every project starts consistent.

## Quick start

```bash
# 1. Click "Use this template" on GitHub, then clone your new repo.
git clone <your-new-repo> && cd <your-new-repo>

# 2. One-command setup (installs deps + Playwright browsers).
./scripts/setup.sh        # or: make setup

# 3. Run it.
pnpm dev                  # http://localhost:5173
```

Then make it yours: run the **design-discovery** prompt chain in
[`docs/ui/setup/`](docs/ui/setup/01-design-discovery-prompt.md) to generate project-specific
design tokens, and start composing pages from the component library.

## What's inside

- **Design tokens** — every colour, radius, shadow, z-index, and motion value is a semantic
  token in [`src/app.css`](src/app.css). Light + dark. Change a token, the whole UI updates.
- **~45 components** across `ui/ layout/ marketing/ forms/ feedback/ data-display/` — typed,
  accessible, variant-documented, built on `bits-ui` where focus-management matters.
- **Route groups** — `(marketing)` public pages, `(app)` authenticated shell (with an auth
  guard), `(auth)` login/signup/reset with `zod`-validated form actions.
- **Testing** — Playwright on desktop **and** mobile against the production build; Vitest for
  pure logic.
- **Docs** — standards, layout patterns, an ADR log, and a 17-prompt AI library. Index:
  [`docs/README.md`](docs/README.md).
- **AI-ready** — [CLAUDE.md](CLAUDE.md) / [AGENTS.md](AGENTS.md) / [AI_RULES.md](AI_RULES.md)
  tell any agent exactly how to work here.

## Scripts

| Command                       | Does                                             |
| ----------------------------- | ------------------------------------------------ |
| `pnpm dev`                    | Start the dev server                             |
| `pnpm build` / `pnpm preview` | Production build / preview it                    |
| `pnpm typecheck`              | `svelte-check` (types)                           |
| `pnpm lint` / `pnpm format`   | Prettier + ESLint / auto-format                  |
| `pnpm test:unit`              | Vitest unit tests                                |
| `pnpm test:e2e`               | Playwright (`:ui` `:headed` `:debug` variants)   |
| `pnpm validate`               | Full local gate: typecheck + lint + unit + build |

`make help` lists the `make` equivalents.

## Project structure

```
src/
  app.css                    design tokens (the only place raw values live)
  lib/components/            ui · layout · marketing · forms · feedback · data-display
  lib/utils/                 pure helpers (cn, formatters)
  lib/server/                server-only code
  routes/(marketing|app|auth)/
  hooks.server.ts            security headers + error handling
tests/e2e/                   Playwright specs
docs/                        standards, patterns, prompts, ADRs
```

Full map: [AI_PROJECT_STRUCTURE.md](AI_PROJECT_STRUCTURE.md).

## Conventions in one breath

Runes + snippets only · semantic tokens only (no raw colours / arbitrary values) · typed
props/loads/actions · `zod` for external input · `resolve()` for internal links · `bits-ui`
for overlays · accessible by default · UI changes ship with Playwright. The full rules:
[AI_RULES.md](AI_RULES.md).

## Deployment

Uses `@sveltejs/adapter-auto`. Pick your target adapter (Vercel, Netlify, Node, Cloudflare,
static, …) in [`svelte.config.js`](svelte.config.js) — see
[`docs/quality/PERFORMANCE_STANDARD.md`](docs/quality/PERFORMANCE_STANDARD.md).

## License

[MIT](LICENSE).
