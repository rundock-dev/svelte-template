# AI_BOOTSTRAP.md — Reading order & how the app boots

Two things every agent needs before working here: **what to read first**, and **how a
request becomes a rendered page**.

## The reading ladder (do this before changing anything)

1. **CLAUDE.md / AGENTS.md** — what the repo is and its philosophy.
2. **AI_PROJECT_STRUCTURE.md** — where each kind of code lives.
3. **AI_RULES.md** — the hard rules.
4. If touching UI, the UI ladder: `docs/ui/UI_AGENT_BOOTSTRAP.md` →
   `DESIGN_TOKENS.md` → `TAILWIND_RULES.md` → `COMPONENT_RULES.md` → `LAYOUT_PATTERNS.md`.
5. If touching data/forms/routing: `docs/architecture/SVELTEKIT_STANDARD.md` (+
   `FORMS_STANDARD.md`, `API_DATA_STANDARD.md`, `ERROR_HANDLING.md`).
6. Before you finish: **AI_REVIEW_CHECKLIST.md**.

## App entry points

| File                        | Role                                                                                                  |
| --------------------------- | ----------------------------------------------------------------------------------------------------- |
| `src/app.html`              | The HTML shell. `%sveltekit.head%` / `%sveltekit.body%` slots.                                        |
| `src/app.css`               | Design tokens + Tailwind + base layer. Imported once in the root layout.                              |
| `src/routes/+layout.svelte` | Root layout: imports `app.css`, mounts `<ModeWatcher/>` (dark mode) and `<Toaster/>` (global toasts). |
| `src/hooks.server.ts`       | `handle` (adds security headers) + `handleError` (user-safe error shape).                             |
| `src/routes/+error.svelte`  | Root error boundary.                                                                                  |

## Request → rendered page (SSR lifecycle)

1. **Request arrives.** `hooks.server.ts` `handle` runs, wraps `resolve(event)`, and sets
   security headers on the response.
2. **Layout guards run.** For `(app)/*`, `(app)/+layout.server.ts` runs first — this is the
   auth boundary (populate `locals.user`, redirect if absent).
3. **`load` runs** (server `+page.server.ts` / universal `+page.ts`) top-down through the
   layout chain, producing typed `data`.
4. **Components render** on the server. `+layout.svelte` → `+page.svelte` compose UI from
   `$lib/components`. `<Seo/>` writes `<head>` tags.
5. **HTML streams** to the browser; then **hydration** makes it interactive (runes wire up,
   `use:enhance` upgrades forms, `mode-watcher` applies the theme).
6. **Errors** thrown in load/render surface via `handleError` → `App.Error` → `+error.svelte`.

## Form submission lifecycle

1. `<form method="POST" use:enhance>` submits (over `fetch` when JS is on; a full POST when off).
2. The matching `actions` in `+page.server.ts` receives `FormData`, validates with `zod`,
   and returns `fail(status, {...})` or `redirect(303, resolve('/…'))`.
3. `use:enhance` applies the result to `form` without a reload; the page shows field errors
   (via `FormField`), a pending state (spinner via `SubmitButton loading`), or navigates.

Both paths run the **same** server `actions` code — that's the progressive enhancement guarantee.

## Adding a "stage" safely

- New global client concern (theme, toasts already exist) → a `.svelte.ts` runes store,
  mounted once in the root layout. Don't reach for a global store for page-local state.
- New cross-cutting request concern (auth, logging, headers) → `hooks.server.ts`.
- New protected area → its own route group with a `+layout.server.ts` guard.
