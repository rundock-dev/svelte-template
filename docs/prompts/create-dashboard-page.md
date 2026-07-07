# Prompt: create a dashboard page

Copy the block below for a new authenticated, data-driven page under the `(app)`
route group (a list view, a detail view, an analytics screen).

---

You are building an authenticated app page in the SvelteKit template in this repo,
under `src/routes/(app)/`. Read `docs/ui/UI_AGENT_BOOTSTRAP.md`,
`docs/ui/COMPONENT_RULES.md`, `docs/architecture/STATE_MANAGEMENT.md`,
`docs/architecture/ERROR_HANDLING.md`, `docs/quality/TYPESCRIPT_STANDARD.md` (typed
`load` examples), and `docs/quality/PLAYWRIGHT_STANDARD.md` before writing any code.

## Page

- **Route:** `<e.g. /(app)/reports>`
- **Data shown:** `<one paragraph — what it fetches/queries, from where>`
- **Primary actions:** `<e.g. filter, paginate, export, delete a row>`

## Steps

1. **Fetch server-side by default.** Add `+page.server.ts` with a typed
   `PageServerLoad` (from `./$types`) that returns the data the page needs — this
   template prefers SSR over client-only fetching (`docs/quality/PERFORMANCE_STANDARD.md`).
   Reach for a client-side fetch only for data that's genuinely client-only (depends on
   browser state) or refreshed without a navigation.
2. **Frame the page in `AppShell`** (if this route group's `+layout.svelte` doesn't
   already provide it) with `Topbar`/`Sidebar` passed as snippets — see
   `src/lib/components/layout/AppShell.svelte`'s header comment for the exact shape.
   Don't build a second app-frame layout from scratch.
3. **Model loading/empty/error/success as a discriminated union** in any client-side
   state (`{ status: 'idle' | 'loading' | 'error' | 'success', ... }`), not independent
   booleans — see `docs/quality/TYPESCRIPT_STANDARD.md`. For pure SSR data with no
   client refetch, the "loading" state doesn't apply — say so rather than adding an
   unused branch.
4. **Tabular data** uses the `Table` compound (`Table`/`TableHeader`/`TableBody`/
   `TableRow`/`TableHead`/`TableCell`) — its wrapper scrolls horizontally so the page
   itself never does. Add `Pagination` for anything beyond a single page of rows, and
   `Skeleton` for the loading state if one exists.
5. **Errors surface through `App.Error`** (`src/app.d.ts`) via `+error.svelte` or a
   thrown `error()` in the load — never a raw stack trace to the client. Route-level
   failures the user caused (not found, forbidden) belong in the load function; use
   `toast.error(...)` only for action-triggered failures (a delete that failed), not
   for the initial page load failing.
6. **Write the Playwright spec** per `docs/quality/UI_TESTING_PROMPT.md`: covering
   empty state (no rows), error state (if the load can fail in a user-facing way),
   success/populated state, and any per-row primary action.

## Files

- `src/routes/(app)/<slug>/+page.svelte`, `+page.server.ts`
- `tests/e2e/<slug>.spec.ts`

## Forbidden

- A client-side `fetch` in `+page.svelte` for data the server could have loaded (defeats
  SSR and adds a loading spinner where there didn't need to be one).
- A hand-rolled table instead of the `Table` compound.
- Leaking a raw error/stack trace into `App.Error` or directly into markup.
- Independent boolean flags (`loading`, `error`, `success`) instead of a tagged union
  where more than one state is possible.

## Definition of done

- [ ] `pnpm typecheck` and `pnpm lint` pass.
- [ ] `pnpm test:e2e` passes, covering empty/error/success states that genuinely apply
      to this page (state the ones that don't apply and why).
- [ ] Data fetching defaults to server-side `load`; any client-side fetch is justified
      in the PR description.
- [ ] No `any` in the load's return type or the page's `data` prop usage.
