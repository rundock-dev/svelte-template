# `src/routes/`

**Purpose:** every page and endpoint, organised into three route groups by audience.

| Group         | For                                    | Guard                                      | Shell                       |
| ------------- | -------------------------------------- | ------------------------------------------ | --------------------------- |
| `(marketing)` | Public pages (home, pricing, features) | none                                       | marketing nav/footer        |
| `(app)`       | The authenticated product (dashboard…) | enforced once in `(app)/+layout.server.ts` | `AppShell` (Sidebar/Topbar) |
| `(auth)`      | Login, signup, reset                   | redirect away _if already_ authenticated   | minimal/centered            |

**Allowed here:** `+page.svelte` (composition only — extract logic to `$lib`, data to
`+page(.server).ts`), `+page.server.ts`/`+page.ts` (typed `load`/`Actions`),
`+layout.svelte`/`+layout.server.ts` (shared shell + guards, e.g. the `(app)` auth
boundary), `+server.ts` (non-page endpoints, e.g. `sitemap.xml/+server.ts`).

**Not allowed here:** hardcoded internal `href`s/`goto()` calls — always
`resolve('/dashboard')` from `$app/paths` (ESLint enforces this); business logic that
belongs in a component or `$lib/server/`; a route group guard duplicated per-page instead
of once in that group's `+layout.server.ts`.

**Naming:** route groups are parenthesised (`(marketing)`, `(app)`, `(auth)`) so they
don't affect the URL. Dynamic segments are bracketed (`[feature]`).

**Example:** `src/routes/(auth)/login/+page.svelte` + `+page.server.ts` — the canonical
form pattern (`enhance` + `FormField` + zod `Actions`) every other form mirrors.

Full standard: `docs/architecture/SVELTEKIT_STANDARD.md`.
