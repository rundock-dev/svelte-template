# Prompt: design system review

Copy the block below to audit components for consistency with this template's
exemplar patterns — a narrower, component-focused cousin of `run-ui-audit.md`.

---

You are reviewing the component set in `src/lib/components` for consistency with this
template's design-system conventions. Read `docs/ui/COMPONENT_RULES.md`,
`docs/ui/DESIGN_TOKENS.md`, and `docs/ui/TAILWIND_RULES.md` first.

## Scope

- **Target:** `<a specific component | all of ui/ | all of layout/>`

## Steps, per component

1. **Shape match.** Does it follow the closest exemplar's structure? A plain
   primitive with variants should look like `Button.svelte` (`tv()` recipe in a
   `<script module>` block, exported variant type, `Props extends Omit<HTMLxAttributes,
'class'>`). A `bits-ui` wrapper should look like `Switch.svelte` (namespace import,
   `WithoutChildrenOrChild<XPrimitive.RootProps>`, `data-[state=…]` styling). A
   compound component should look like `card/` (folder, one file per part, `index.ts`
   barrel).
2. **Token compliance.** Only semantic colour utilities, only the fixed radius/shadow/
   z/motion scales — no raw palette colours, no unjustified arbitrary values.
3. **Class merge convention.** `class?: string` prop, destructured as `className`,
   merged **last** via `cn(...)`.
4. **Comment header.** A one-line HTML comment at the top of the file stating what the
   component is and how to use it.
5. **Barrel presence.** Exported from the correct `index.ts`, importable from
   `$lib/components/ui` (or `layout`) — not just from its own file path.
6. **Variant naming consistency.** If two components both have a "danger/destructive"
   style option, do they name it the same way (`variant="destructive"` in both, not
   `destructive` in one and `danger` in the other)? Naming drift here is exactly what
   this review exists to catch.
7. **Accessibility baseline.** Focus-visible ring present on anything interactive,
   decorative icons `aria-hidden`, icon-only controls have `aria-label` — cross-check
   against `docs/quality/ACCESSIBILITY_STANDARD.md` rather than re-deriving the rules.

## Output

A per-component pass/fail table:

```
Component        | Shape match | Tokens only | cn() last | Barrel | Notes
Button.svelte     | pass        | pass         | pass       | pass   | reference exemplar
Tooltip.svelte    | fail        | pass         | pass       | fail   | not exported from ui/index.ts
```

Any "fail" gets either fixed in the same change (small, mechanical fixes — barrel
export, comment header) or filed as a flagged deviation with a one-line reason if
fixing it is out of scope for this pass.

## Definition of done

- [ ] Every component in scope has a row in the output table.
- [ ] Every "fail" is either fixed (with `pnpm typecheck && pnpm lint` passing after)
      or explicitly flagged with a reason, not silently left out.
- [ ] Naming/variant drift across components (not just within one file) is called out
      specifically — this review's main value is catching cross-component
      inconsistency a single-file review would miss.
