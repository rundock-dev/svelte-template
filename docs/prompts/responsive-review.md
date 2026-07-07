# Prompt: responsive review

Copy the block below to audit a page across breakpoints and confirm it behaves
correctly on both Playwright projects.

---

You are reviewing a screen in this repo for responsive correctness. Read
`docs/ui/TAILWIND_RULES.md` (mobile-first rule), `docs/ui/DESIGN_TOKENS.md` (container
widths, breakpoint scale), and `docs/ui/RESPONSIVE_RULES.md` before starting.

## Target

- **Page:** `<path>`

## Steps

1. **Confirm mobile-first class ordering.** Every responsive utility should read
   smallest-viewport-first with breakpoint prefixes layering on top
   (`flex-col sm:flex-row`), never a desktop-first override
   (`flex-row max-sm:flex-col`). Flag any instance of the latter.
2. **Check the breakpoint scale is Tailwind's unmodified default** — `sm` 640px, `md`
   768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px — and that the page doesn't invent a
   custom width via an arbitrary value (`min-w-[400px]`) instead of using these.
3. **Confirm layout primitives are doing the width/columns work** —
   `Container`(`size="content"|"wide"|"prose"`), `Grid`, `Stack` — rather than one-off
   fixed pixel widths on a `div`.
4. **Run the page through both Playwright projects** (`desktop-chromium`,
   `mobile-chromium`) — either the existing spec or `pnpm test:e2e:ui` interactively —
   and check for: horizontal page-level scroll (should never happen; a wide `Table`
   should scroll within its own wrapper, not the page), overlapping/clipped content at
   any of the five breakpoints, and touch-target size on mobile (interactive elements
   comfortably tappable, not just visually present).
5. **Verify any `hidden`/`flex` breakpoint toggle is intentional and mobile-first** —
   e.g. `hidden lg:flex` (hidden by default, shown at `lg`) is fine; confirm the
   direction matches the actual intent (mobile nav vs. desktop nav) rather than
   assuming.
6. **Visual check.** If the page has a `toHaveScreenshot()` assertion, compare the
   `desktop-chromium` and `mobile-chromium` baselines side by side for the same
   content — flag anything that looks unintentionally different (not just resized).

## Output

A finding per breakpoint issue: location, what breaks, the fix (usually "use the
existing scale/primitive instead of the arbitrary value").

## Definition of done

- [ ] No page-level horizontal scroll at any breakpoint.
- [ ] All responsive classes are mobile-first.
- [ ] `pnpm test:e2e` passes on both `desktop-chromium` and `mobile-chromium`.
- [ ] Any arbitrary width/breakpoint value found is replaced with the existing scale
      or a layout primitive, or explicitly justified per the narrow allowlist in
      `docs/ui/TAILWIND_RULES.md`.
