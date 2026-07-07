# Design brief (example)

A filled-in example of the output `01-design-discovery-prompt.md` produces, for a
plausible B2B SaaS product. Use this to see the expected shape and level of detail
before running the real interview — it is not this template's actual brief (this
template ships the brand-neutral placeholder tokens documented in
[`../DESIGN_TOKENS.md`](../DESIGN_TOKENS.md)).

---

- **Product type:** SaaS analytics dashboard — teams track product usage metrics and
  set up alerts. Public marketing site + authenticated app in the same codebase.
- **Audience:** Product managers and engineers at mid-size B2B companies. Technical
  enough to tolerate density in the app, but the marketing site needs to sell to
  non-technical stakeholders too (VPs, founders) — so the two halves have different
  density needs (see Density below).
- **Brand personality:** confident / precise / calm. Not playful, not corporate-cold —
  somewhere between Linear's restraint and Stripe's polish.
- **Visual references:**
  - **Linear** — information density in the app shell, restrained colour (mostly
    grayscale + one accent), fast/subtle motion.
  - **Stripe Dashboard** — the marketing site's typography confidence and generous
    whitespace; their use of a single saturated blue as the only strong colour.
  - **Vercel** — dark mode as a first-class citizen, not an afterthought skin.
- **Primary colour:** a saturated indigo/blue, close to `hsl(243 75% 59%)` — brand-shifted
  from the template default (`hsl(222 89% 55%)`) to feel less "default Bootstrap blue."
  **Status colours:** conventional (green/amber/blue/red) — this audience reads status
  colour semantically and shouldn't have to relearn it.
- **Light/dark:** both, default **dark** — the target audience (engineers, PMs living in
  the dashboard most of the day) skews dark-mode-first; marketing pages should still
  look intentional in light mode for prospects who land there with system light mode.
- **Density:** **compact** in `(app)` (data tables, dense metric grids); **comfortable**
  in `(marketing)` (generous section padding, larger type). This is a per-route-group
  density choice, not a single global one — flag this explicitly in
  `docs/ui/COMPONENT_RULES.md`'s design-defaults note (step 04) so new `(app)` work
  defaults to smaller control sizes without affecting marketing pages.
- **Typography:** system-stack sans is fine — no custom font. (Considered Inter, decided
  the perf cost isn't justified for v1; revisit only if brand review pushes back.)
- **Radius:** moderate — close to this template's default (`0.625rem`), maybe nudged
  down slightly (`0.5rem`) for a slightly more "serious tool" feel than the default.
- **Shadows:** flat/bordered in `(app)` (dense UI, borders read faster than shadows at
  a glance); elevated is fine for the marketing site's feature cards.
- **Motion:** minimal — fast, functional transitions. No expressive enter/exit
  animation in the dashboard; the marketing site can afford slightly more (hero fade-in
  on load) but nothing scroll-jacked or gratuitous.
- **Accessibility target:** WCAG 2.2 AA (this template's baseline) — no higher
  compliance target named, but the buyer persona includes enterprise procurement, so
  keyboard-only and screen-reader flows through the whole app (not just marketing) need
  to actually work, not just pass an automated scanner.
- **Avoid:** no purple (a competitor's brand colour), no illustrated/cartoon empty
  states (reads as consumer-grade for this audience — prefer a plain icon + text empty
  state), no hamburger menu on desktop `(app)` — persistent sidebar only.

---

Feeding this brief into `02-generate-design-tokens-prompt.md` would, for example: shift
`--primary` to the indigo above (light **and** dark variants, contrast-checked), keep
status colours conventional, nudge `--radius` to `0.5rem`, and add a documentation note
in [`../DESIGN_TOKENS.md`](../DESIGN_TOKENS.md) that `(app)` routes default to
`Button size="sm"`-equivalent density while `(marketing)` keeps `size="md"`/`"lg"`.
