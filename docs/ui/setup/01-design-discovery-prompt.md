# Prompt: design discovery interview

Run this first, on a fresh clone, before any component or token work. Copy the block
below into your agent as-is. It interviews you (or your product brief) and writes the
answer to `docs/ui/DESIGN_BRIEF.md`. The next prompt in the chain
(`02-generate-design-tokens-prompt.md`) consumes that file directly — answer in enough
detail that it can.

---

You are a design-systems interviewer for a SvelteKit template at
`/home/gilfoyley/personal/dockrun-dev/svelte-template`. Ask me the questions below, one
section at a time, waiting for my answer before moving to the next. Don't skip a
section just because you can guess the answer — a wrong guess costs more later than a
short question now. When every section is answered, write the whole thing to
`docs/ui/DESIGN_BRIEF.md` in the exact shape shown at the bottom, and stop — do not
touch `src/app.css` or any component in this prompt. See
`docs/ui/setup/DESIGN_BRIEF.example.md` for a filled-in reference.

## Questions, in order

1. **Product type.** What is this? (SaaS dashboard, marketing site + app, internal
   admin tool, consumer mobile-first app, developer tool/docs site, e-commerce, …)
2. **Audience.** Who uses it day to day? (developers, executives, consumers, internal
   ops staff) How technical are they? Does that push toward denser or more spacious UI?
3. **Brand personality.** Three adjectives for how the product should feel (e.g.
   "confident, calm, precise" vs. "playful, bold, energetic"). Is there an existing
   brand/style guide to match, or is this greenfield?
4. **Visual references.** Name 1–3 products whose look you want to be near (e.g.
   "Linear", "Stripe Dashboard", "Notion") — and say what specifically you like about
   each (density? colour? typography? motion?). If you have screenshots/URLs, list them.
5. **Colour direction.** A primary brand colour (hex/name if you have one, or "pick
   something professional/blue" if not) and whether status colours (success/warning/
   info/destructive) should be conventional (green/amber/blue/red) or brand-shifted.
6. **Light/dark.** Ship both (default), light-only, or dark-only? If both, which is the
   default the app opens in for a first-time visitor?
7. **Density.** Compact (dense tables, tight padding — ops tools, admin) or comfortable
   (marketing sites, consumer apps, generous whitespace)? This mainly affects control
   height defaults and section vertical rhythm, not the token values themselves.
8. **Typography feeling.** System-stack sans (default, zero perf cost) is fine unless you
   have a strong opinion — geometric/modern (e.g. Inter-like), humanist/warm, or a
   distinct display face for headings only? Any web font is a deliberate cost — see
   `docs/quality/PERFORMANCE_STANDARD.md` — so name a real reason if you want one.
9. **Radius.** Sharp/square (0–4px, technical/serious), moderate (8–10px, this
   template's default, balanced), or soft/rounded (12px+, friendly/consumer)?
10. **Shadows.** Flat/bordered (rely on borders, minimal elevation — technical/dense
    UIs), or elevated (visible shadow layers — consumer/marketing, more depth)?
11. **Motion.** Minimal (fast, functional, near-instant — admin/ops tools) or expressive
    (noticeably eased transitions, deliberate enter/exit — consumer/marketing)? This
    tunes the duration/easing values, not whether motion exists at all (reduced-motion
    support is non-negotiable regardless of this answer).
12. **Accessibility requirements.** Beyond this template's baseline (WCAG 2.2 AA, see
    `docs/quality/ACCESSIBILITY_STANDARD.md`) — is there a specific compliance target
    (government/NDIS/enterprise procurement), or specific user needs (low vision,
    motor-impairment, screen-reader-primary users) that should raise the bar further?
13. **Things to avoid.** Any colours, patterns, or comparisons to explicitly steer away
    from (a competitor's exact look, a colour associated with a bad past product, a
    pattern the team has been burned by before — e.g. "no hamburger menus on desktop").

## Output shape — `docs/ui/DESIGN_BRIEF.md`

```markdown
# Design brief

- **Product type:** …
- **Audience:** …
- **Brand personality:** … / … / …
- **Visual references:** … (what specifically to take from each)
- **Primary colour:** … | **Status colours:** conventional | brand-shifted
- **Light/dark:** both (default: light|dark) | light-only | dark-only
- **Density:** compact | comfortable
- **Typography:** system-stack | custom (name + reason)
- **Radius:** sharp | moderate | soft
- **Shadows:** flat/bordered | elevated
- **Motion:** minimal | expressive
- **Accessibility target:** WCAG 2.2 AA (baseline) | … (if higher)
- **Avoid:** …
```

Once written, hand `docs/ui/DESIGN_BRIEF.md` to
`docs/ui/setup/02-generate-design-tokens-prompt.md`.
