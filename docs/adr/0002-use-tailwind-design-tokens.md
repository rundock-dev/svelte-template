# 0002. Use Tailwind v4 CSS-first design tokens

- **Status:** Accepted
- **Date:** 2026-07-07
- **Deciders:** Template maintainers

## Context

A template that other projects fork needs a design system that is (a) easy to rebrand
without touching component code, (b) automatically correct in both light and dark mode,
and (c) simple enough for an automated review pass — human or AI agent — to enforce
mechanically ("is this colour allowed or not?" should be a grep, not a judgement call).

Tailwind v4 changed its configuration model from a JS file (`tailwind.config.ts` with
`theme.extend`) to CSS-first configuration via `@theme`. We needed to decide both
whether to adopt v4's CSS-first model and, separately, whether components should be
allowed to reach for Tailwind's default colour palette (`bg-blue-500`, `text-gray-700`,
…) directly or be restricted to a smaller, semantic set.

## Decision

We will define every colour, radius, shadow, motion curve, and z-index layer as a CSS
custom property in `src/app.css`, and **ban raw values everywhere else**.

- `:root` / `.dark` hold the only raw values (HSL colours, one base `--radius`, shadow
  strings) — this is the only place in the codebase a colour literal is allowed to
  exist.
- `@theme inline` maps each raw token to a Tailwind utility (`--color-primary: var(--primary)`
  → `bg-primary` / `text-primary` / `border-primary` / `ring-primary`). `inline` keeps
  the utility referencing the CSS variable at paint time, so `.dark` flips every
  utility with zero component changes and zero rebuild.
- Components use **only** the semantic utility set: `background foreground card
card-foreground popover popover-foreground primary primary-foreground secondary
secondary-foreground muted muted-foreground accent accent-foreground destructive
destructive-foreground success success-foreground warning warning-foreground info
info-foreground border input ring` for colour, `rounded-{sm,md,lg,xl,2xl}` for
  radius, `shadow-{xs,sm,md,lg,xl}` for elevation, `z-{dropdown,sticky,overlay,modal,
popover,toast,tooltip}` for stacking, `duration-{fast,base,slow}` /
  `ease-{standard,emphasized,decelerate}` for motion. No `tailwind.config.ts` exists —
  there is nowhere else to add a colour.
- Dark mode is class-based (`.dark` toggled by `mode-watcher`), not a
  `prefers-color-scheme` media query, via `@custom-variant dark (&:where(.dark, .dark *))`.
- Bracketed arbitrary values (`bg-[#fff]`, `h-[37px]`) are forbidden except a narrow,
  documented allowlist (third-party embed dimensions, content-driven grid-template
  columns, runtime-computed non-colour values) — see `docs/ui/TAILWIND_RULES.md`.

## Consequences

**Positive**

- Rebranding is a single-file edit: change `:root`/`.dark` in `src/app.css`, every
  component updates with no component-level changes.
- Dark mode correctness is structural, not a per-component checklist item — a
  component styled entirely with semantic tokens is already correct in both modes.
- The enumerable token list turns "did this PR introduce an off-brand colour" into a
  mechanical check (grep for `bg-[a-z]+-[0-9]` or a raw hex/`oklch()`), which is exactly
  what `docs/prompts/run-ui-audit.md` and `docs/prompts/design-system-review.md` do.
- Every token pair is chosen and verified for AA contrast up front (see
  `docs/quality/ACCESSIBILITY_STANDARD.md`), so using the token system correctly is
  also using it accessibly.

**Negative / trade-offs**

- A genuinely new one-off visual value requires adding a token first, rather than
  reaching for an inline utility — a small amount of friction traded for consistency.
- The arbitrary-value ban needs a documented, narrow escape hatch (data-driven grid
  columns, third-party embed sizes) or it becomes unworkable at the edges; that
  allowlist itself needs occasional judgement calls.

**Neutral / follow-ups**

- Typography and font stacks are system-font-only by default (no web font shipped) —
  a deliberate performance trade-off, not part of this ADR's scope; see
  `docs/quality/PERFORMANCE_STANDARD.md` for how to add a brand font deliberately.
- A design-discovery prompt chain (`docs/ui/setup/`) exists to regenerate the token
  set from a brand brief rather than hand-editing every value.

## Alternatives considered

- **Tailwind v3 + `tailwind.config.ts` (`theme.extend`).** The previous, JS-config
  model. Rejected: v4's CSS-first `@theme` expresses the same mapping natively, without
  a JS build-config layer sitting between the token and the generated utility.
- **CSS-in-JS (vanilla-extract, styled-components).** Co-locates styles with
  components. Rejected: adds either a build step or runtime cost, and doesn't align
  with `bits-ui`'s plain-class styling model, which this template depends on for
  accessible primitives.
- **A themed component library (Material-style, Chakra-style).** Ships a design
  system out of the box. Rejected: heavier bundle, and its opinionated visual defaults
  fight a from-scratch, brand-neutral starting point more than they help.
- **Tailwind's default palette, no semantic layer.** Simplest possible option — just
  use `bg-blue-500` etc. directly. Rejected: no enforced contrast pairing, no
  structural dark-mode story (every component would need its own `dark:` variant), and
  no mechanical way to catch drift in review.
