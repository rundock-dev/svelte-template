# Prompt: generate design tokens from the brief

Run after `01-design-discovery-prompt.md` has produced `docs/ui/DESIGN_BRIEF.md`. This
prompt turns that brief into concrete token values and writes them into
`docs/ui/DESIGN_TOKENS.md`. It does **not** touch `src/app.css` — that's
`03-generate-tailwind-theme-prompt.md`'s job, run after this one. Keeping the two
separate means you can review the numbers in a doc before they land in code that ships.

---

You are updating design token documentation for the SvelteKit template at
`/home/gilfoyley/personal/dockrun-dev/svelte-template`. Read
`docs/ui/DESIGN_BRIEF.md` and the current `docs/ui/DESIGN_TOKENS.md` first. Do not read
or edit `src/app.css` in this step.

## Task

Translate every answer in the design brief into concrete token values, and rewrite
`docs/ui/DESIGN_TOKENS.md`'s tables in place (keep its structure — colour tokens, radius
scale, shadow scale, typography, motion, z-index, container widths — only the _values_
and rationale prose change).

Rules for the translation:

1. **Colour** — derive a full light + dark pair for every semantic token in the existing
   list (`background, foreground, card, card-foreground, popover, popover-foreground,
primary, primary-foreground, secondary, secondary-foreground, muted, muted-foreground,
accent, accent-foreground, destructive, destructive-foreground, success,
success-foreground, warning, warning-foreground, info, info-foreground, border, input,
ring`) from the brief's primary colour + status-colour direction. Do not add or remove
   tokens — if the brief implies a need for one that doesn't exist (e.g. a second brand
   accent), flag it as an open question rather than inventing a token name silently.
   Use HSL, matching the existing format (`hsl(H S% L%)`), for hand-editability.
   Every pair must pass **WCAG AA contrast (4.5:1 for text, 3:1 for large
   text/UI)** between the surface and its foreground, in both light and dark — compute
   or verify this, don't eyeball it.
2. **Radius** — map the brief's sharp/moderate/soft answer to a `--radius` base:
   sharp ≈ `0.25rem`–`0.375rem`, moderate ≈ `0.5rem`–`0.75rem` (this template ships
   `0.625rem`), soft ≈ `0.875rem`–`1rem`. The derived scale (`sm/md/lg/xl/2xl`) keeps
   the existing `-4px / -2px / +0 / +4px / +8px` offsets from that base.
3. **Shadow** — if the brief says flat/bordered, keep shadow values but note in the doc
   that components should lean on `border-border` over `shadow-*` for separation
   (don't delete the shadow scale — some components still need it, e.g. dialogs,
   toasts). If elevated, you may deepen the shadow steps' opacity slightly, keeping the
   dark-mode values heavier than light-mode as the current file already does.
4. **Typography** — if the brief chose system-stack, no change needed. If it named a
   custom font with a reason, document the font stack AND flag (don't silently
   implement) that adding the actual `@font-face`/import is a `03-…` + code-level
   follow-up with a perf cost — see `docs/quality/PERFORMANCE_STANDARD.md`.
5. **Motion** — minimal → tighten durations (e.g. fast 100ms/base 160ms/slow 240ms);
   expressive → the existing values (120/200/320ms) or slightly slower. Keep three
   easing curves; don't add a fourth without a named use case.
6. **Z-index, container widths** — leave unchanged unless the brief's product type
   specifically implies a new layer or width (e.g. a docs-heavy product might want a
   `container-docs` step) — if so, add it and say why in one line, don't add
   speculative extra steps "for later".

## Output

- Updated `docs/ui/DESIGN_TOKENS.md` with the new values in every table.
- A short "Rationale" note under each changed section explaining the mapping from the
  brief (one or two sentences — this is what the next agent reads to sanity-check your
  numbers, not a design essay).
- List any open questions (e.g. "brief implies a second accent colour — confirm before
  `03-…` adds a token") at the end, under a `## Open questions` heading. If there are
  none, omit the heading.

Then hand off to `docs/ui/setup/03-generate-tailwind-theme-prompt.md` to write these
values into `src/app.css`.
