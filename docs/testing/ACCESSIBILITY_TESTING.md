# Accessibility Testing

How to verify the rules in `docs/quality/ACCESSIBILITY_STANDARD.md` actually hold, in
Playwright. That doc is the "what must be true"; this one is "how to prove it."

## Keyboard-only walkthroughs

Drive the page with the keyboard exactly as a screen-reader or switch-access user
would — no `page.click()`, only `page.keyboard`:

```ts
import { expect, test } from '@playwright/test';

test('dialog is fully keyboard-operable', async ({ page }) => {
	await page.goto('/');

	// Tab to the trigger, open with Enter/Space
	await page.keyboard.press('Tab');
	await expect(page.getByRole('button', { name: 'Open' })).toBeFocused();
	await page.keyboard.press('Enter');

	// Focus moved into the dialog (bits-ui's focus-trap)
	const dialog = page.getByRole('dialog', { name: 'Confirm' });
	await expect(dialog).toBeVisible();

	// Escape closes it and returns focus to the trigger
	await page.keyboard.press('Escape');
	await expect(dialog).not.toBeVisible();
	await expect(page.getByRole('button', { name: 'Open' })).toBeFocused();
});
```

This is the shape for any `Dialog`/`DialogContent` composition
(`src/lib/components/ui/dialog`) — bits-ui provides the focus-trap and Escape
handling; the test's job is to prove it's actually wired up on _this_ screen, not to
re-test bits-ui itself.

## Roles and accessible names

Query by role + name — if `getByRole('button', { name: '…' })` can't find an element,
that's an accessibility bug (no accessible name), not a test-writing problem to route
around with a CSS selector:

```ts
await expect(page.getByRole('heading', { level: 1 })).toHaveText('Svelte Engineering Standard');
await expect(page.getByRole('button', { name: 'Dismiss notification' })).toBeVisible();
```

## Focus assertions

`toBeFocused()` is the direct check that tab order and programmatic focus moves are
correct — use it after every keyboard interaction that's supposed to move focus (open
a dialog, submit a form, dismiss a toast), not only after the initial `Tab`.

## Live-region announcements

`Toast.svelte` sets `role="alert"`/`aria-live="assertive"` for error toasts and
`role="status"`/`aria-live="polite"` for everything else. Assert the announcement
lands in the right region, not just that the text appears somewhere on the page:

```ts
await page.getByRole('button', { name: 'Show a toast' }).click();
await expect(page.getByRole('status')).toContainText('It works!');
```

An error-variant toast must be asserted via `page.getByRole('alert')` instead — if a
failure path only ever produces a `status` region, that's a bug in the component, not
a reason to loosen the test.

## Heading order

```ts
const headings = await page.getByRole('heading').all();
const levels = await Promise.all(headings.map((h) => h.evaluate((el) => Number(el.tagName[1]))));

expect(levels[0]).toBe(1); // exactly one h1, and it's first
for (let i = 1; i < levels.length; i++) {
	expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1); // never skips a level going down
}
```

## Optional: axe integration

For broader automated coverage (contrast, ARIA misuse, landmark structure) beyond what
the targeted assertions above catch, add `@axe-core/playwright`:

```bash
pnpm add -D @axe-core/playwright
```

```ts
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('home page has no automatic a11y violations', async ({ page }) => {
	await page.goto('/');
	const results = await new AxeBuilder({ page }).analyze();
	expect(results.violations).toEqual([]);
});
```

Treat this as a floor, not a ceiling — axe catches automatable issues (missing/wrong
accessible names, contrast, landmarks) but not "this dialog doesn't trap focus" or
"this live region never announces." Keep the targeted keyboard walkthroughs above
regardless of whether you add axe.

## Manual checklist (not automatable)

Run this once per significant new screen — none of it is caught by Playwright or axe:

- [ ] Screen reader spot-check (VoiceOver on macOS, NVDA on Windows): does the page
      make sense read top-to-bottom with no visual context?
- [ ] Colour contrast on any new token pair — verified per
      `docs/quality/ACCESSIBILITY_STANDARD.md#colour-contrast-aa`, not eyeballed.
- [ ] Zoom to 200% / reflow: no horizontal scroll, no clipped or overlapping content.
- [ ] Tab through the whole screen with the mouse unplugged (mentally) — does every
      interactive element get a visible focus ring and a sensible tab order?

## Cross-reference

Rules these tests enforce: `docs/quality/ACCESSIBILITY_STANDARD.md`. Coverage
checklist and locator conventions shared with every other e2e spec:
`docs/quality/PLAYWRIGHT_STANDARD.md`, [E2E_TESTING.md](E2E_TESTING.md).
