# Prompt: accessibility review

Copy the block below to audit a page or component against this template's
accessibility standard.

---

You are running an accessibility review of a screen or component in this repo. Read
`docs/quality/ACCESSIBILITY_STANDARD.md` in full first — the review below is that
document's checklist applied to a specific target, not a general WCAG skim.

## Target

- **Page or component:** `<path>`

## Steps

1. **Semantic HTML pass.** Every interactive element is a real `<button>`/`<a href>`/
   native form control — flag any `<div>`/`<span>` with a click handler standing in
   for one. Check heading levels are sequential with exactly one `<h1>` if this is a
   full page.
2. **Manual keyboard pass.** Tab through the whole screen: does focus reach every
   interactive element, in a sensible order? Does `Enter`/`Space` activate buttons?
   Does `Escape` close any overlay? Is the focus ring visible at every stop (not
   suppressed by a missing `focus-visible:outline-*` trio)?
3. **Labels.** Every form field has a real `<label for>` (not a placeholder standing
   in for one). Every error/hint is linked via `aria-describedby`, and the field sets
   `aria-invalid` when invalid.
4. **Icons.** Decorative icons have `aria-hidden="true"`; icon-only controls have an
   `aria-label` describing the action, not the icon.
5. **Live regions.** Anything that updates without a navigation (a toast, an async
   save confirmation) uses `role="status"`/`aria-live="polite"` for routine updates,
   `role="alert"`/`aria-live="assertive"` only for errors needing immediate attention.
6. **Contrast.** If this review touches a new colour/token pair, verify AA contrast
   (4.5:1 normal text, 3:1 large text/UI) in both light and dark.
7. **Composite widgets** (menus, tabs, comboboxes, dialogs) are built on `bits-ui`, not
   hand-rolled — confirm arrow-key nav, focus trap, and return-focus-on-close all work
   as `bits-ui` provides them.

## Output

Walk the full checklist in `docs/quality/ACCESSIBILITY_STANDARD.md`'s "Review
checklist" section explicitly — check each box or state why it doesn't apply, don't
skip by omission. Report violations as:

```
Location                          | Violation                                | Fix
src/lib/components/ui/Foo.svelte  | icon-only button has no aria-label       | add aria-label="Close"
src/routes/(app)/settings/+page   | error text not linked to its field       | add aria-describedby
```

## Definition of done

- [ ] Every item in `ACCESSIBILITY_STANDARD.md`'s checklist explicitly addressed.
- [ ] Any fix applied gets a Playwright keyboard-navigation test added or updated
      (`docs/quality/UI_TESTING_PROMPT.md`) — passing visually is not the same as
      passing for a keyboard/screen-reader user.
- [ ] `pnpm typecheck`, `pnpm lint`, and `pnpm test:e2e` pass after any fix.
