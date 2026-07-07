# AI_PROJECT_STRUCTURE.md — Where code belongs

The map. When you create a file, this tells you where it goes and what may live there.
When unsure where something belongs, it almost always belongs in `$lib`, not in a route.

```
svelte-template/
├─ src/
│  ├─ app.css                 # DESIGN TOKENS + Tailwind + base layer (only place raw values live)
│  ├─ app.html                # HTML shell
│  ├─ app.d.ts                # App.Error / App.Locals types
│  ├─ hooks.server.ts         # security headers + user-safe error handling
│  ├─ lib/
│  │  ├─ components/
│  │  │  ├─ ui/               # primitives: Button, Input, Select, Dialog, Table, Toast, …
│  │  │  ├─ layout/          # AppShell, Sidebar, Topbar, Container, Section, Stack, Grid, PageHeader
│  │  │  ├─ marketing/       # Hero, FeatureGrid, PricingSection, FAQSection, CTASection, …
│  │  │  ├─ forms/           # FormField, FormError, FormHint, SubmitButton
│  │  │  ├─ feedback/        # EmptyState, LoadingState, ErrorState, SuccessState
│  │  │  ├─ data-display/    # MetricCard, DataTable, StatusBadge, Timeline, ActivityFeed
│  │  │  └─ Seo.svelte       # <head> metadata helper
│  │  ├─ utils/              # PURE helpers (cn, formatters) — server+client safe, unit-tested
│  │  └─ server/             # SERVER-ONLY code (db, auth, secrets) — never imported by client
│  └─ routes/
│     ├─ +layout.svelte      # root layout (app.css, ModeWatcher, Toaster)
│     ├─ +error.svelte       # root error boundary
│     ├─ sitemap.xml/        # +server.ts endpoint
│     ├─ (marketing)/        # public pages (home, pricing, features) + marketing chrome
│     ├─ (app)/              # authenticated app; guarded by (app)/+layout.server.ts
│     └─ (auth)/             # login / signup / reset (form actions + zod)
├─ tests/
│  ├─ e2e/                   # Playwright specs (run on desktop + mobile)
│  └─ unit/                  # Vitest unit tests (also allowed as src/**/*.spec.ts)
├─ docs/                     # standards, patterns, prompt library, ADRs (see docs/README.md)
├─ static/                   # robots.txt, llms.txt, .well-known/security.txt, assets
└─ scripts/                  # setup.sh (one-command bootstrap)
```

## Decision guide — "where does my new … go?"

| I'm adding …                         | It goes in …                                                      |
| ------------------------------------ | ----------------------------------------------------------------- |
| A reusable button/input/overlay      | `src/lib/components/ui/`                                          |
| Page structure (shell, grid, header) | `src/lib/components/layout/`                                      |
| A marketing section                  | `src/lib/components/marketing/`                                   |
| A form field / submit control        | `src/lib/components/forms/`                                       |
| An empty/loading/error/success view  | `src/lib/components/feedback/`                                    |
| A metric/table/timeline for data     | `src/lib/components/data-display/`                                |
| A pure helper (format, calc, `cn`)   | `src/lib/utils/`                                                  |
| DB access, auth, anything secret     | `src/lib/server/`                                                 |
| A new public page                    | `src/routes/(marketing)/…`                                        |
| A new authenticated page             | `src/routes/(app)/…`                                              |
| Data for a page                      | that route's `+page.server.ts` (server) or `+page.ts` (universal) |
| A form action                        | that route's `+page.server.ts` `actions`                          |
| A cross-cutting request concern      | `src/hooks.server.ts`                                             |
| A design token (colour, radius…)     | `src/app.css` (and document in `docs/ui/DESIGN_TOKENS.md`)        |
| A Playwright spec                    | `tests/e2e/`                                                      |
| A unit test                          | `tests/unit/` or next to the code as `*.spec.ts`                  |
| A standard / pattern / prompt        | `docs/…` (and link it from `docs/README.md`)                      |

## Import conventions

- Components: `import { Button } from '$lib/components/ui'` (barrel per category).
- Utils: `import { cn } from '$lib/utils/cn'`.
- Never import from `$lib/server` in client-reachable code.
- Internal navigation: `import { resolve } from '$app/paths'`.
