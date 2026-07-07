# Prompt: write tokens into `src/app.css`

Run after `02-generate-design-tokens-prompt.md` has updated `docs/ui/DESIGN_TOKENS.md`
with concrete values. This prompt is the only one in the chain that edits real code —
it writes those values into `src/app.css` and updates `docs/ui/TAILWIND_USAGE.md` if the
mechanics changed (new plugin, new token category). It does not touch any component.

---

You are updating `src/app.css` for the SvelteKit template at
`/home/gilfoyley/personal/dockrun-dev/svelte-template`. Read the current
`docs/ui/DESIGN_TOKENS.md` (already updated with the brief's concrete values) and the
current `src/app.css` first. Every value you write must come from `DESIGN_TOKENS.md` —
do not invent a value here that isn't already documented there.

## Task

1. **`:root`** — replace each `--<token>` value with the one from
   `docs/ui/DESIGN_TOKENS.md`'s colour table, keeping every existing token name (don't
   rename, add, or drop a token in this step — that was step 02's job, and if it flagged
   open questions, resolve those with the user first). Replace `--radius` with the new
   base. Replace the five `--shadow-*` values.
2. **`.dark`** — same, using the dark-mode column of the same table.
3. **`@theme inline`** — only touches if step 02 added a genuinely new token category
   (e.g. a new container width). If the token set is unchanged, this block needs no
   edits — it already maps every existing `--<token>` name generically.
4. **Typography** — if the brief named a custom font, update `--font-sans` here, and
   add the actual font-loading mechanism (self-hosted `@font-face` in this same file, or
   a `<link>`/`fontsource` import — pick the lowest-cost option that satisfies the
   brief, per `docs/quality/PERFORMANCE_STANDARD.md`). If system-stack, no change.
5. **Motion** — replace `--duration-*`/`--ease-*` values if step 02 changed them.
6. Leave `@layer base`, the z-index scale, and container widths untouched unless step
   02's doc update explicitly changed one of them — quote the exact line from
   `DESIGN_TOKENS.md` you're implementing if you do.

## Verify before finishing

- Every colour pair still meets WCAG AA contrast (recompute if you rounded any HSL
  value during transcription — don't just trust step 02's numbers a second time).
- No token was added, renamed, or removed — this step is a value swap only. If you
  believe a token genuinely needs to change shape, stop and say so instead of doing it
  silently.
- `pnpm run dev` (or ask the orchestrator to) still starts cleanly and the home page at
  `src/routes/(marketing)/+page.svelte` renders in both light and dark without a
  contrast regression — check visually if you have a browser tool available.
- Update `docs/ui/TAILWIND_USAGE.md` only if the _mechanics_ changed (a new plugin, a
  new `@theme` prefix in use) — not for a plain value swap.

## Forbidden in this step

- Adding a new Tailwind plugin.
- Touching any file under `src/lib/components/`.
- Introducing an arbitrary value or a token name not already in `DESIGN_TOKENS.md`.

Then hand off to `docs/ui/setup/04-generate-component-rules-prompt.md` to reconcile
component-level defaults (density, control sizing) with the new design.
