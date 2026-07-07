# Accessibility Standard

Target: WCAG 2.2 AA. This is not a checklist run once before ship — it's a set of
defaults the component library already gives you. Most of the work is "use the
primitive instead of hand-rolling," not "remember to add ARIA."

## Semantic HTML first

Reach for the element that has the behaviour built in before reaching for a `div` plus
JavaScript plus ARIA. A `<button>` gets keyboard focus, `Enter`/`Space` activation, and
the `button` role for free; a `<div onclick>` gets none of it and needs all three
hand-wired back on.

- Buttons for actions, `<a href>` for navigation — never a `<div>`/`<span>` with a
  click handler standing in for either.
- Headings (`<h1>`–`<h6>`) in document order, one `<h1>` per page — see below.
- `<label>`/`fieldset`+`legend` for form structure, not visual proximity alone.
- Lists (`<ul>`/`<ol>`) for list content, tables for tabular data — don't fake either
  with divs and CSS grid.

## Keyboard navigation

Every interactive element must be reachable and operable with a keyboard alone —
`Tab`/`Shift+Tab` to move focus, `Enter`/`Space` to activate, `Escape` to dismiss
overlays, arrow keys inside composite widgets (menus, tabs, radio groups). This is
free when you use semantic HTML or bits-ui; it's the thing you'll break if you hand-roll
a custom control instead.

**Never build a click-only interaction.** If `onclick` is the only way to trigger
something, it fails this rule — pair it with a real `<button>`/`<a>` (keyboard-operable
by default) rather than adding `onkeydown` handlers to a `<div>`.

## Visible focus

`src/app.css` sets one global focus style — do not remove it, do not override it with a
weaker one, and don't rely on the browser default instead:

```css
:focus-visible {
	outline: 2px solid var(--color-ring);
	outline-offset: 2px;
}
```

Every custom interactive primitive in `src/lib/components/ui` repeats the matching
utility classes so the ring survives Tailwind's default `outline: none` reset:

```
focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring
```

Copy this exactly on any new interactive component (see `Button.svelte`, `Input.svelte`,
`Switch.svelte`, `Checkbox.svelte`). `:focus-visible` (not `:focus`) means the ring only
shows for keyboard users, not on every mouse click — don't swap it back to `:focus`.

## ARIA only when needed

ARIA is a patch for when semantic HTML runs out, not a default to reach for. Order of
preference:

1. Semantic element with the right implicit role — no ARIA needed.
2. Semantic element + a native attribute (`disabled`, `required`, `aria-invalid` when
   truly needed to convey a state HTML has no attribute for).
3. A bits-ui primitive, which manages the ARIA + keyboard model for you (see below).
4. Hand-written ARIA — last resort, and only for attributes that add information
   (`aria-label` on an icon-only button, `aria-describedby` linking a hint/error to its
   field, `aria-live`/`role="status"|"alert"` on a region that updates without a page
   navigation).

Decorative icons get `aria-hidden="true"` — every icon in `Button.svelte`, `Toast.svelte`,
`Checkbox.svelte`, etc. already does this; keep doing it on new icon usage. An icon that
_is_ the only content of a control (icon-only button) needs an `aria-label` instead.

## Labels for every form field

Every input needs a programmatically associated label — not a `<p>` above it, not a
placeholder standing in for a label (placeholders disappear on input and are not
reliably read as a label by all assistive tech).

The primitives (`Input.svelte`, `Textarea.svelte`) deliberately render _only_ the
control — no label, no hint, no error markup — and take an `invalid` prop plus
whatever `id`/`aria-*` attributes are spread via `...rest`:

```svelte
<!-- Input.svelte renders: -->
<input aria-invalid={invalid || undefined} {...rest} />
```

Wiring the label, hint text, and error message together is the job of the
`FormField` wrapper (see `Input.svelte`'s own header comment and
`docs/architecture/FORMS_STANDARD.md`) — it owns generating a stable `id`, pointing the
`<label for>` at it, and linking hint/error text via `aria-describedby` so screen readers
announce them when the field receives focus:

```svelte
<label for="email">Email</label>
<Input id="email" invalid={!!error} aria-describedby={error ? 'email-error' : undefined} />
{#if error}
	<p id="email-error" class="text-sm text-destructive">{error}</p>
{/if}
```

Don't ship a form field with a bare `<Input>` and no `<label>` — that's the single most
common a11y regression, and it's invisible if you only test with a mouse.

## Heading hierarchy

One `<h1>` per page, and headings don't skip levels on the way down (`h1` → `h2` →
`h3`, never `h1` → `h3`). Headings describe document structure for screen-reader users
navigating by heading — treat "what looks like a good size" as a styling problem
(solve it with Tailwind text utilities) and heading level as a structure problem
entirely separate from it.

## Colour contrast (AA)

Every token pair in `src/app.css` (`--background`/`--foreground`,
`--primary`/`--primary-foreground`, `--destructive`/`--destructive-foreground`, …) is
chosen to meet AA contrast (4.5:1 normal text, 3:1 large text/UI components) in both
`:root` and `.dark`. This is why the hard rule in the component brief bans raw colour
utilities (`bg-blue-500`, arbitrary hex) — a one-off colour skips the token pairing and
skips the contrast guarantee with it.

If you add a new token pair, verify the ratio (browser devtools contrast checker, or
`https://webaim.org/resources/contrastchecker/`) before adding it to `@theme inline` in
`app.css`, and add both a light and dark value.

## Reduced motion

`app.css` already disables animation/transition durations globally for users who
request it — you don't need to (and shouldn't) add a per-component
`prefers-reduced-motion` check:

```css
@media (prefers-reduced-motion: reduce) {
	*,
	*::before,
	*::after {
		animation-duration: 0.01ms !important;
		transition-duration: 0.01ms !important;
		scroll-behavior: auto !important;
	}
}
```

This covers Tailwind's `transition-*`/`animate-*` utilities and CSS animations alike.
It does not cover JS-driven motion (e.g. a manually-scripted `requestAnimationFrame`
loop) — if you ever add one, gate it on
`matchMedia('(prefers-reduced-motion: reduce)').matches` yourself.

## Modals trap focus — use bits-ui, don't hand-roll

Any overlay that should hold keyboard focus while open (dialog, drawer, alert dialog)
is built on bits-ui's `Dialog`/`AlertDialog` primitives, the same wrapper shape as
`Switch.svelte`. bits-ui already handles: focus moves into the dialog on open, `Tab`
cycles within it, `Escape` closes it, focus returns to the trigger on close. Do not
write a custom `keydown` handler to replicate any of this.

## Menus are keyboard-usable — use bits-ui, don't hand-roll

Dropdowns, select lists, comboboxes, tabs: build them on bits-ui's `DropdownMenu` /
`Select` / `Tabs` namespaces (see `Select.svelte` for the pattern). Arrow-key
navigation, typeahead, and `aria-activedescendant`/`role="listbox"` wiring are bits-ui's
job. Style the parts with semantic tokens keyed off `data-[state=…]`/`data-[highlighted]`
— don't touch the interaction logic.

## Status/alert live regions

Anything that updates the page without a navigation and the user needs to know about
(a toast, a form submission result, an async save confirmation) needs a live region so
screen-reader users hear it without having to be focused on it. `Toast.svelte` is the
reference:

```svelte
<div
	role={item.variant === 'error' ? 'alert' : 'status'}
	aria-live={item.variant === 'error' ? 'assertive' : 'polite'}
>
```

Rule: `role="alert"`/`aria-live="assertive"` for errors that need immediate attention
(interrupts the screen reader); `role="status"`/`aria-live="polite"` for everything else
(announced after the current speech finishes). Never mark routine confirmations as
assertive — it's the ARIA equivalent of a notification that vibrates your phone for no
reason.

## Review checklist

- [ ] Every interactive element is a real `<button>`/`<a>`/native form control, not a
      `div`/`span` with a click handler.
- [ ] Tab order reaches every interactive element; nothing is keyboard-unreachable.
- [ ] Focus is visible on every custom interactive element
      (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`).
- [ ] Every form field has a real associated `<label>` (via `FormField`, or a manual
      `for`/`id` pair) — not a placeholder alone.
- [ ] Errors/hints are linked with `aria-describedby`; invalid fields set
      `aria-invalid`.
- [ ] Icon-only controls have `aria-label`; decorative icons have `aria-hidden="true"`.
- [ ] Heading levels are sequential, one `<h1>` per page.
- [ ] Any new colour token pair meets AA contrast in both light and dark.
- [ ] No hand-rolled focus-trap, keyboard-menu, or ARIA-from-scratch where a bits-ui
      primitive already exists for it.
- [ ] Async updates that matter to the user go through a live region
      (`role="status"`/`"alert"`), not silently into the DOM.
- [ ] Verified with a Playwright keyboard-navigation test (see
      `PLAYWRIGHT_STANDARD.md`) — passing visually is not the same as passing for a
      keyboard/screen-reader user.
