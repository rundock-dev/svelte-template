# Prompt: performance review

Copy the block below to investigate and improve bundle size, image handling, and Core
Web Vitals for a page or the whole app.

---

You are running a performance review in this repo. Read
`docs/quality/PERFORMANCE_STANDARD.md` in full first — most performance work here is
"don't undo SvelteKit's defaults," not adding new tooling.

## Target

- **Scope:** `<a specific page | the whole app | "after adding dependency X">`

## Steps

1. **Build and read the chunk table.** `pnpm build` prints a per-chunk size table —
   read it, don't just check it succeeded. Look for: a single route's chunk much
   larger than its neighbours (usually an unnecessary import not needed at first
   paint), or a dependency appearing in a shared chunk when it should be route-local.
2. **Measure with Lighthouse against the prod build**, never `vite dev`:
   ```bash
   pnpm build && pnpm preview &
   npx lighthouse http://localhost:4173/<route> --view
   ```
   Track LCP, CLS, and INP individually — don't rely on the aggregate score, which can
   hide one regressed metric.
3. **Images.** Every `<img>` has explicit `width`/`height` (or `aspect-ratio`); below-
   the-fold images are `loading="lazy"`; the hero/LCP image is eager; photographic
   content prefers `.webp`/`.avif` over `.png`/`.jpg`.
4. **JS weight.** Confirm `@lucide/svelte` icons are imported per-icon
   (`@lucide/svelte/icons/<name>`), not as a barrel. Check `package.json` for any new
   dependency added since the last review and ask whether the platform (`<details>`,
   CSS `:has()`/`scroll-snap`) or an already-installed one (`bits-ui`) could have
   covered it instead.
5. **SSR vs. client fetch.** Confirm data-heavy pages default to `+page.server.ts`
   loads rather than a client-side `fetch` in `onMount`/`$effect` — SSR avoids the
   loading-spinner waterfall and helps both LCP and SEO.
6. **Hydration weight.** Check for components that render static content (marketing
   copy, footers) but carry their own reactive state/effects they don't need — these
   ship hydration JS for nothing.
7. **Fonts.** Confirm no web font was added without following the deliberate opt-in
   steps in `docs/quality/PERFORMANCE_STANDARD.md` (self-hosted, `font-display: swap`,
   preloaded, `--font-sans` updated with the system stack still last as fallback).

## Output

- The chunk-size table, before and after if this review follows a change.
- Lighthouse LCP/CLS/INP, before and after.
- A list of specific fixes applied (each tied to a metric it should move) or findings
  flagged for a follow-up change.

## Definition of done

- [ ] `pnpm build` chunk table reviewed, not just "build succeeded."
- [ ] Lighthouse run against the production build (`pnpm preview`), not `vite dev`.
- [ ] Any regression in LCP/CLS/INP relative to the prior measurement is explained or
      fixed, not silently accepted.
- [ ] No new dependency added without checking `docs/quality/PERFORMANCE_STANDARD.md`'s
      "avoid unnecessary JS" section first.
