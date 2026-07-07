# Prompt: create a new page

Copy the block below, fill in the placeholders, and use it for any new route that
doesn't fit the more specific landing/dashboard/settings/auth prompts.

---

You are adding a new route to the SvelteKit template in this repo. Read
`docs/ui/UI_AGENT_BOOTSTRAP.md`, `docs/ui/COMPONENT_RULES.md`,
`docs/architecture/SVELTEKIT_STANDARD.md`, and `docs/quality/TYPESCRIPT_STANDARD.md`
before writing any code. If the page is public, also read
`docs/marketing/SEO_STANDARD.md`.

## Page

- **Route:** `<path, e.g. /pricing or /(app)/reports>`
- **Purpose:** `<one paragraph — what this page shows or does, and to whom>`
- **Public or authenticated:** `<public (marketing) / authenticated (app) / auth flow (auth)>`

## Steps

1. **Pick the route group.** Public/marketing pages go under
   `src/routes/(marketing)/`, authenticated app pages under `src/routes/(app)/`,
   login/signup/reset pages under `src/routes/(auth)/`. Don't create a page outside all
   three groups without a specific reason — route groups are how layout and
   code-splitting stay separated (see ADR `docs/adr/0001-use-sveltekit.md`).
2. **Decide what data the page needs.** No data beyond static content → `+page.svelte`
   only. Server-only data (DB, secrets) → add `+page.server.ts` with a typed
   `PageServerLoad` imported from `./$types`. Data that must also be fetchable
   client-side → `+page.ts` with `PageLoad`. Validate anything crossing a trust
   boundary with `zod` — see `docs/quality/TYPESCRIPT_STANDARD.md`.
3. **Compose the page from existing primitives** — `Container`, `Section`, `Stack`,
   `Grid`, `PageHeader` from `$lib/components/layout`, and `Button`/`Card`/etc. from
   `$lib/components/ui`. Don't hand-roll a layout wrapper that already exists.
4. **Add `<Seo>`** at the top of the script if the page is public (`title`,
   `description`, and `noindex` if it's a staging/thin page) — see
   `docs/marketing/SEO_STANDARD.md`.
5. **Internal links use `resolve()`** from `$app/paths`, never a hardcoded string —
   ESLint's `svelte/no-navigation-without-resolve` enforces this.
6. **Write the Playwright spec** — follow `docs/quality/PLAYWRIGHT_STANDARD.md` and,
   for full state coverage (empty/loading/error/success, keyboard nav, forms), run
   `docs/quality/UI_TESTING_PROMPT.md` against this route.

## Files

- `src/routes/<group>/<slug>/+page.svelte` (and `+page.server.ts`/`+page.ts` if needed)
- `tests/e2e/<slug>.spec.ts`

## Forbidden

- `export let`, `on:click`, `<slot>` — runes and snippets only.
- Raw colour utilities or arbitrary values in `class` strings — semantic tokens only
  (`docs/ui/TAILWIND_RULES.md`).
- A hardcoded `href="/some/path"` for an internal link instead of `resolve()`.
- Business logic or a database call directly in `+page.svelte` — that belongs in
  `+page.server.ts`.

## Definition of done

- [ ] `pnpm typecheck` passes.
- [ ] `pnpm lint` passes.
- [ ] `pnpm test:unit` passes (if you added any pure logic to test).
- [ ] `pnpm test:e2e` passes, desktop + mobile, covering at minimum: page renders,
      primary action/CTA, and keyboard navigation.
- [ ] Public pages: `<Seo>` present with a real title/description.
- [ ] The diff touches only the route's own files plus the Playwright spec — no
      drive-by edits to shared components.
