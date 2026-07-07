# AI_REVIEW_CHECKLIST.md — Run before declaring work done

Go through this before you say a task is complete. If any box can't be ticked, the work
isn't finished. Don't claim success without running the commands.

## Always

- [ ] `pnpm typecheck` — 0 errors (no `any`, no `@ts-ignore`).
- [ ] `pnpm lint` — clean (Prettier + ESLint, including `no-navigation-without-resolve`).
- [ ] `pnpm test:unit` — green.
- [ ] `pnpm build` — succeeds.
- [ ] No secrets added to client-reachable code; no `$lib/server` imported on the client.
- [ ] New dependency? Justified and documented (ADR if architectural).

## If you changed or added UI

- [ ] Semantic tokens only — no raw colours, hex, or arbitrary values (`docs/ui/TAILWIND_RULES.md`).
- [ ] `class?` prop accepted and merged last with `cn()`.
- [ ] Runes + snippets only (no `export let`, `on:`, `<slot>`).
- [ ] Responsive: checked on mobile **and** desktop.
- [ ] Accessible: keyboard-operable, visible focus, labelled controls, one `<h1>` per page,
      sufficient contrast, reduced-motion respected (`docs/quality/ACCESSIBILITY_STANDARD.md`).
- [ ] Interactive overlay? Built on `bits-ui` (focus trap + keyboard for free).
- [ ] Exported from the category barrel (`index.ts`).

## If you changed or added a page/route

- [ ] `+page.svelte` is composition only; logic lives in `$lib`, data in `+page(.server).ts`.
- [ ] `<Seo/>` present with a real title + description.
- [ ] Internal links use `resolve()`.
- [ ] `load`/`actions` are typed; external input validated with `zod`.
- [ ] Errors return user-safe messages (`App.Error`), details logged server-side only.

## Testing (required for UI-facing work)

- [ ] Playwright coverage added/updated for the changed screen.
- [ ] Covers desktop **and** mobile viewports.
- [ ] Covers the relevant states (empty / loading / error / success) and keyboard navigation.
- [ ] `pnpm test:e2e` is green. **Report the result** — UI work is not done without it.

## Finishing

- [ ] Ran `pnpm validate` and it passed.
- [ ] Docs updated if behaviour, tokens, or conventions changed.
