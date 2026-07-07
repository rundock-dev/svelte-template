# Playwright Standard

End-to-end coverage lives in `tests/e2e/*.spec.ts` and is the primary behavioural test
layer for this template — Vitest (`tests/unit`, `src/**/*.test.ts`) is node-only unit
tests, it does not render Svelte components or drive a browser. If you changed UI, the
e2e suite is where you prove it still works.

## How the suite runs (`playwright.config.ts`)

```ts
export default defineConfig({
	testDir: 'tests/e2e',
	use: { baseURL: 'http://localhost:4173' },
	projects: [
		{ name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
		{ name: 'mobile-chromium', use: { ...devices['Pixel 7'] } }
	],
	webServer: {
		command: 'pnpm run build && pnpm run preview',
		port: 4173,
		reuseExistingServer: !process.env.CI
	}
});
```

Three things follow directly from this config:

1. **Every spec runs twice** — once per project (`desktop-chromium`, `mobile-chromium`).
   You do not write separate mobile tests; the same spec file executes against both
   viewports automatically. A spec that only makes sense on one viewport is the
   exception, not the default — gate it with `test.skip(({ isMobile }) => ...)`.
2. **Tests run against the production build**, not `vite dev`. This is deliberate: it
   catches SSR/hydration bugs, adapter quirks, and anything `vite dev`'s HMR papers
   over. `pnpm test:e2e` builds first — expect it to be slower than a dev-server-backed
   suite, and don't "fix" that by pointing `baseURL` at `pnpm dev`.
3. **`reuseExistingServer` is off in CI** — CI always builds fresh. Locally, if
   `localhost:4173` is already serving, Playwright reuses it (faster iteration).

## The rule: UI changed → tests change

No PR that changes markup, a route, or component behaviour merges without a
corresponding update to `tests/e2e`. This is not optional coverage — an agent must not
report UI work as "done" without a test report (pass/fail + which states were
exercised). See `UI_TESTING_PROMPT.md` for the exact prompt to generate that coverage.

## What every screen's spec must cover

Not all of these apply to every screen — a static marketing section has no
loading/error state — but check each box and skip deliberately, don't skip by omission:

- **Desktop AND mobile** — free from the two-project setup above; don't add
  `test.skip` unless the behaviour is genuinely viewport-specific.
- **Empty / loading / error / success states** — anything that fetches or submits data
  has at least four paths. Mock or seed to hit each one; don't only test the happy path.
- **Keyboard navigation** — tab order reaches every interactive element, `Enter`/`Space`
  activates buttons, `Escape` closes overlays. Use `page.keyboard.press(...)`, assert
  focus with `toBeFocused()`.
- **Forms** — required-field validation, submit success, submit failure (server
  `fail()` response rendering field errors), and that the submit control shows a
  busy/disabled state while pending.
- **Route navigation** — internal links resolve and land on the expected URL/heading;
  browser back/forward works where relevant.
- **Critical CTAs** — the primary action on the page (sign up, checkout, submit) always
  gets its own explicit test, independent of a broader "page renders" test.
- **Visual checks for important screens** — `expect(page).toHaveScreenshot()` for
  screens where a regression would be a design/CSS bug rather than a logic bug
  (landing page hero, dashboard layout, empty states). Don't snapshot everything —
  screenshots are the highest-maintenance assertion type, spend them on screens that
  matter.

## Locators — best practice

Query the way a user or assistive technology finds the element, not the way the DOM
happens to be shaped. Ranked preference:

1. `getByRole(role, { name })` — matches the accessibility tree; also proves the
   element is actually accessible (a `<div onclick>` fails this by construction).
2. `getByLabel`, `getByPlaceholder` — for form fields without a clear role name.
3. `getByText` — for static content, prose, headings without a stable role query.
4. `getByTestId` — last resort, only when there is no accessible name to hook into
   (e.g. a purely decorative container needed for a visual test).

**Never** select by CSS class, DOM structure (`div > div:nth-child(2)`), or Tailwind
utility class — those are styling, not identity, and change on every design tweak.

```ts
// good — role + accessible name, survives markup refactors
await page.getByRole('button', { name: 'Show a toast' }).click();
await page.getByRole('link', { name: 'Pricing' }).click();
await page.getByLabel('Email address').fill('a@example.com');

// bad — brittle, breaks the moment a class or wrapper div changes
await page.locator('.btn-primary').click();
await page.locator('div.card > button').click();
```

## Web-first assertions

Use `expect(locator)...` assertions — they auto-retry until the condition holds or the
timeout expires, instead of asserting on a snapshot in time.

```ts
// good — retries until visible/enabled, no manual waitFor needed
await expect(page.getByRole('status')).toBeVisible();
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();
await expect(page).toHaveURL('/dashboard');

// bad — races the render, flaky under load
const el = await page.$('.toast');
expect(el).not.toBeNull();
```

## Scripts

| Script                 | Use                                                                             |
| ---------------------- | ------------------------------------------------------------------------------- |
| `pnpm test:e2e`        | Full suite, headless, both projects — what CI runs                              |
| `pnpm test:e2e:ui`     | Playwright's UI mode — pick tests, watch them run, inspect DOM/network per step |
| `pnpm test:e2e:headed` | Run headless=false — watch the real browser                                     |
| `pnpm test:e2e:debug`  | Playwright Inspector — step line by line, pause on failure                      |

Reach for `:ui` first when writing a new spec (fastest feedback loop), `:debug` when a
specific assertion is flaky and you need to see why.

## Template spec skeleton

```ts
import { expect, test } from '@playwright/test';

test.describe('contact form', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/contact');
	});

	test('renders the empty state', async ({ page }) => {
		await expect(page.getByRole('heading', { name: 'Contact us' })).toBeVisible();
		await expect(page.getByRole('button', { name: 'Send message' })).toBeDisabled();
	});

	test('shows validation errors on invalid submit', async ({ page }) => {
		await page.getByLabel('Email').fill('not-an-email');
		await page.getByRole('button', { name: 'Send message' }).click();
		await expect(page.getByText('Invalid email')).toBeVisible();
	});

	test('submits successfully', async ({ page }) => {
		await page.getByLabel('Email').fill('a@example.com');
		await page.getByLabel('Message').fill('A message long enough to pass validation.');
		await page.getByRole('button', { name: 'Send message' }).click();
		await expect(page.getByRole('status')).toContainText('Message sent');
	});

	test('supports keyboard-only submission', async ({ page }) => {
		await page.getByLabel('Email').focus();
		await page.keyboard.type('a@example.com');
		await page.keyboard.press('Tab');
		await page.keyboard.type('A message long enough to pass validation.');
		await page.keyboard.press('Tab'); // reaches submit button
		await expect(page.getByRole('button', { name: 'Send message' })).toBeFocused();
		await page.keyboard.press('Enter');
		await expect(page.getByRole('status')).toContainText('Message sent');
	});

	test('matches the visual baseline', async ({ page }) => {
		await expect(page).toHaveScreenshot('contact-form.png');
	});
});
```

This runs unmodified against both `desktop-chromium` and `mobile-chromium` — screenshots
land in separate per-project files via `snapshotPathTemplate`, so they never clash.
