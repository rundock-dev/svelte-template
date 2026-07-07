# Prompt: reconcile component rules with the chosen design

Run last, after `src/app.css` carries the new tokens (`03-generate-tailwind-theme-prompt.md`).
This prompt reviews `docs/ui/COMPONENT_RULES.md` against `docs/ui/DESIGN_BRIEF.md` and
updates only the parts of the doc that are genuinely design-dependent (density,
default sizing) — not the structural rules (runes, typed props, bits-ui), which don't
change with brand.

---

You are reconciling `docs/ui/COMPONENT_RULES.md` with a new design brief for the
SvelteKit template at `/home/gilfoyley/personal/dockrun-dev/svelte-template`. Read
`docs/ui/DESIGN_BRIEF.md`, `docs/ui/DESIGN_TOKENS.md`, and the current
`docs/ui/COMPONENT_RULES.md` first. This step does not touch `src/app.css` (already
done) and does not rewrite existing components wholesale — it updates documented
defaults and flags which shipped components, if any, should be revisited for the new
density/radius/shadow direction.

## What can change here

- **Density → default control size.** If the brief chose "compact", note that new
  components should default their `size`/`sm`-equivalent variant rather than `md`, and
  that existing dense contexts (table row actions, toolbars) should prefer the smaller
  variant already in the recipe (see `Button.svelte`'s `size` variants) — this is a
  documentation update to `COMPONENT_RULES.md`'s guidance, not a rewrite of
  `buttonVariants` itself (the variants already exist; only the _recommended default
  for new call sites_ changes).
- **Shadows vs. borders.** If the brief chose flat/bordered, add a line to
  `COMPONENT_RULES.md` steering new components toward `border` for separation and
  `shadow-*` only where elevation is functionally meaningful (dialogs, toasts,
  dropdowns) — cross-reference `docs/ui/DESIGN_TOKENS.md`'s shadow-scale rationale from
  step 02.
- **Motion.** If the brief chose "minimal", note that new interactive components should
  prefer `duration-fast`/`ease-standard` over the emphasized/slow pair by default.
- **Icon/accent usage.** If the brief's brand personality suggests icons should be more
  or less prominent (e.g. an icon-forward dashboard vs. a text-forward admin tool), say
  so as one line of guidance — don't add a new prop or component for this.

## What must NOT change here

- The runes/typed-props/`cn()`/bits-ui/accessibility contract — those are structural,
  not brand-dependent. If you think the brief demands a structural change (e.g. "no
  focus rings, they clash with our look"), stop and flag it explicitly rather than
  weakening an accessibility rule — a brand preference never overrides
  `docs/quality/ACCESSIBILITY_STANDARD.md`.
- The folder/barrel conventions (single-file vs. compound, `ui/index.ts`).
- Any component's actual source file — this prompt updates the _doc_. If a shipped
  component's hardcoded default now visibly conflicts with the brief (e.g. `Button`
  defaults to `size: 'md'` but the brief is emphatically compact), name the specific
  file and line as a follow-up task rather than editing it inline — token/doc changes
  and component-code changes should land as separate reviewable steps.

## Output

- Updated `docs/ui/COMPONENT_RULES.md` with a short "Design defaults" note (a handful of
  lines, not a new section) reflecting density/shadow/motion guidance from the brief.
- A bullet list of any shipped component files whose hardcoded default now conflicts
  with the brief, for a human/agent to action as a separate change.

This is the last step in the chain. After this, new components built against
`docs/ui/COMPONENT_RULES.md` will match the brief without any further prompt-chain
runs — only re-run the chain from step 01 if the brand direction changes again.
