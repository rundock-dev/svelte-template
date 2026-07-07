# Prompt: run a UI audit

Copy the block below to sweep the whole UI layer for convention drift — this is a
report, not an automatic fix.

---

You are auditing the UI layer of the SvelteKit template in this repo for convention
violations. Read `docs/ui/COMPONENT_RULES.md`, `docs/ui/TAILWIND_RULES.md`, and
`docs/ui/DESIGN_TOKENS.md` first — the audit is a mechanical check against the rules
those docs define, not a matter of taste.

## Scope

- **Target:** `<the whole src/lib/components + src/routes tree | a specific directory>`

## What to check, and how

1. **Raw colours and arbitrary values.** Grep for violations rather than eyeballing:
   ```
   grep -rnE 'bg-(red|blue|green|yellow|purple|pink|indigo|gray|slate|zinc|neutral|stone|orange|teal|cyan|sky|violet|fuchsia|rose|amber|lime|emerald)-[0-9]+' src
   grep -rnE 'text-(red|blue|green|yellow|purple|pink|indigo|gray|slate|zinc|neutral|stone|orange|teal|cyan|sky|violet|fuchsia|rose|amber|lime|emerald)-[0-9]+' src
   grep -rnE '#[0-9a-fA-F]{3,8}\b' src/lib/components src/routes
   grep -rnE '\[(h|w|p|m|top|left|right|bottom)-\[' src
   ```
   Every hit is a violation unless it falls in the narrow arbitrary-value allowlist in
   `docs/ui/TAILWIND_RULES.md` (and is commented as such).
2. **Legacy Svelte syntax.** `grep -rn "export let" src`, `grep -rn "on:click" src`,
   `grep -rn "<slot" src` — all forbidden under this template's runes-only rule.
3. **`class` string concatenation instead of `cn()`.** Look for template-literal class
   strings (``class={`... ${className}`}``) or `+`-concatenated classes — should be
   `cn('...', className)`.
4. **`any` and suppressed type errors.** `grep -rn ": any" src`,
   `grep -rn "@ts-ignore\|@ts-expect-error" src`.
5. **Barrel drift.** Confirm every `.svelte` file directly under `ui/` and `layout/`
   (not inside a compound folder) has a corresponding export in that folder's
   `index.ts`, and that every compound folder (`card/`, `dialog/`, `table/`,
   `radio-group/`, `toast/`) exports all of its parts.
6. **Shape drift against the exemplars.** For each component in `ui/`, check it
   matches the pattern of its closest exemplar (`Button.svelte` for a plain primitive
   with variants, `Switch.svelte` for a `bits-ui` wrapper, `card/` for compound) —
   `Props extends Omit<HTMLxAttributes, 'class'>`, `class?: string` merged last via
   `cn()`, a one-line usage comment at the top of the file.
7. **Accessibility spot-checks.** Icon-only buttons without `aria-label`, decorative
   icons without `aria-hidden="true"`, custom interactive elements missing the
   `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`
   trio.

## Output

A findings table, one row per violation:

```
File                                  | Line | Violation                          | Fix
src/lib/components/ui/Foo.svelte      | 12   | bg-blue-500 (raw palette colour)   | bg-primary
src/routes/(marketing)/+page.svelte   | 40   | h-[37px] arbitrary value           | h-9 or h-10
```

Group by severity: token/colour violations and legacy-syntax violations are hard
blockers; barrel drift and missing comments are lower-priority cleanup.

## Definition of done

- [ ] Every grep pattern above run against the target scope, not sampled.
- [ ] Findings reported as a table (file, line, violation, suggested fix) — this
      prompt does not require applying fixes; if asked to also fix, apply the smallest
      diff per finding and re-run `pnpm typecheck && pnpm lint` afterward.
- [ ] No false positive left unexplained — an allowlisted arbitrary value must be
      noted as compliant (has its justifying comment), not flagged as a violation.
