# Prompt: create a landing page

Copy the block below for a new marketing/landing page under the `(marketing)` route
group (home, pricing, a campaign page, etc.).

---

You are building a marketing page in the SvelteKit template in this repo, under
`src/routes/(marketing)/`. Read `docs/ui/UI_AGENT_BOOTSTRAP.md`,
`docs/ui/COMPONENT_RULES.md`, `docs/ui/DESIGN_TOKENS.md`,
`docs/marketing/SEO_STANDARD.md`, `docs/quality/ACCESSIBILITY_STANDARD.md`, and
`docs/quality/PLAYWRIGHT_STANDARD.md` before writing any markup.

## Page

- **Route:** `<e.g. /(marketing)/pricing>`
- **Sections:** `<e.g. hero, feature grid, testimonial, pricing table, final CTA>`
- **Primary conversion action:** `<e.g. "Start free trial" button, contact form submit>`

## Steps

1. **Add `<Seo>` first**, at the top of the script block — real `title` (under ~60
   chars) and `description` (~155 chars), not a placeholder. Add Open Graph `image` if
   one exists for this page.
2. **Structure with layout primitives**, not raw `div`s with one-off widths:
   `Container` (pick `size="content"` for a normal page, `"wide"` for something
   dashboard-dense, `"prose"` for long-form copy) wrapping `Section`s, `Grid`/`Stack`
   for internal arrangement, `PageHeader` for a title + subtitle + actions block. See
   `src/routes/(marketing)/+page.svelte` for the current shape to match.
3. **Compose sections from `ui/` primitives** — `Button`/`buttonVariants`, `Card` +
   its parts, `Badge`. Don't write new one-off styled `div`s for something a primitive
   already covers.
4. **Mobile-first classes** — unprefixed class for the smallest viewport, breakpoint
   prefixes (`sm:`/`md:`/`lg:`) layer on top, never the reverse. See
   `docs/ui/TAILWIND_RULES.md` rule 4.
5. **One `<h1>`**, sequential heading levels down through sections — this is both an
   accessibility and an SEO requirement here, not just a style choice.
6. **Every image** gets explicit `width`/`height`, `loading="lazy"` below the fold,
   eager for the hero image — see `docs/quality/PERFORMANCE_STANDARD.md`.
7. **Write the Playwright spec**, following `docs/quality/UI_TESTING_PROMPT.md`:
   render check, the primary CTA tested explicitly, keyboard navigation, and a visual
   snapshot (`toHaveScreenshot`) — landing pages are exactly the layout-sensitive
   screens that check is for.

## Files

- `src/routes/(marketing)/<slug>/+page.svelte`
- `tests/e2e/<slug>.spec.ts`

## Forbidden

- Raw colour utilities or arbitrary pixel widths instead of `Container`/`Grid`/`Stack`.
- A desktop-first class order (`flex-row max-sm:flex-col`).
- Skipping `<Seo>` on a public, indexable page.
- A hand-rolled carousel/accordion/modal where CSS (`<details>`, `scroll-snap`) or
  `bits-ui` already covers it — see `docs/quality/PERFORMANCE_STANDARD.md`.

## Definition of done

- [ ] `pnpm typecheck` and `pnpm lint` pass.
- [ ] `pnpm test:e2e` passes, desktop + mobile, including the primary CTA test and a
      visual snapshot.
- [ ] `<Seo>` present with a real title/description; heading hierarchy is sequential
      with exactly one `<h1>`.
- [ ] No image causes layout shift (explicit dimensions) and below-the-fold images are
      lazy.
