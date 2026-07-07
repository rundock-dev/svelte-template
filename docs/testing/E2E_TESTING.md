# E2E Testing (Playwright)

Practical guide to writing and running `tests/e2e/*.spec.ts`. For the enforced rules
(coverage checklist, locator ranking, what "done" means) see
`docs/quality/PLAYWRIGHT_STANDARD.md` — this doc is the "how," that one is the "what."

## First-time setup

```bash
pnpm exec playwright install chromium
```

Both projects below run Chromium engines (`Desktop Chrome` and `Pixel 7` emulation),
so you don't need the Firefox/WebKit binaries a plain `playwright install` would
otherwise fetch.

## Where specs live

`tests/e2e/*.spec.ts` — one file per screen or flow (`home.spec.ts`,
`contact-form.spec.ts`). `playwright.config.ts` sets `testDir: 'tests/e2e'`; anything
outside that folder isn't picked up.

## Two projects, one spec file

```ts
projects: [
	{ name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
	{ name: 'mobile-chromium', use: { ...devices['Pixel 7'] } }
]
```

Every spec runs against both automatically — write one file, not one per viewport.
Run everything:

```bash
pnpm test:e2e
```

Run a single project (fast loop while writing a spec, or to chase down a mobile-only
failure):

```bash
pnpm exec playwright test --project=desktop-chromium
pnpm exec playwright test tests/e2e/home.spec.ts --project=mobile-chromium
```

Only branch behaviour per viewport (`test.skip(({ isMobile }) => ...)`) when the UI
itself genuinely differs on mobile (e.g. a hamburger menu with no desktop
equivalent) — one assertion set for both is the default.

## Why it runs against the prod build

```ts
webServer: {
	command: 'pnpm run build && pnpm run preview',
	port: 4173,
	reuseExistingServer: !process.env.CI
}
```

`vite dev` hides SSR/hydration bugs and adapter-specific behaviour that only show up
in a built app. `pnpm test:e2e` builds first — that's deliberately slower than a
dev-server-backed suite; don't "optimise" it away by pointing `baseURL` at `vite dev`.
`baseURL: 'http://localhost:4173'` means specs call `page.goto('/')`, never a
hardcoded host.

Locally, if something is already serving `:4173`, Playwright reuses it
(`reuseExistingServer`); CI always rebuilds fresh.

## Web-first assertions and locators

```ts
await expect(page.getByRole('button', { name: 'Show a toast' })).toBeVisible();
```

`expect(locator)...` retries until it passes or times out — no manual
`waitForTimeout`. Locate by role/label/text (what a user or screen reader finds),
never by CSS class or DOM structure. Full ranking and more examples:
`docs/quality/PLAYWRIGHT_STANDARD.md`.

## What to drive in a spec

- **Route navigation** — click a link, assert `toHaveURL(...)` and that the landing
  page's heading is visible. Internal `<a>`s in this app are built via `resolve()`
  (`$app/paths`), so the resulting href is always a real route — assert on the outcome
  (URL/heading), not the raw `href` string.
- **Forms** — fill via `getByLabel`, submit, assert the validation/success/error
  outcome (`getByRole('status'|'alert')` for toasts, `getByText` for inline errors).
- **Keyboard** — `page.keyboard.press('Tab' | 'Enter' | 'Escape')`, assert focus with
  `toBeFocused()`. See [ACCESSIBILITY_TESTING.md](ACCESSIBILITY_TESTING.md) for the
  full walkthrough pattern.
- **CTAs** — the primary action on a screen gets its own test, not just incidental
  coverage inside a "page renders" test.

## Scripts

| Script                 | Use                                                         |
| ---------------------- | ----------------------------------------------------------- |
| `pnpm test:e2e`        | Headless, both projects — what CI runs                      |
| `pnpm test:e2e:ui`     | Playwright UI mode — pick/watch/inspect tests interactively |
| `pnpm test:e2e:headed` | Real browser window                                         |
| `pnpm test:e2e:debug`  | Playwright Inspector, step line by line                     |

Write new specs against `:ui` (fastest feedback loop), reach for `:debug` when one
assertion is flaky and you need to see why.

## Template spec skeleton

Against the actual home page (`src/routes/(marketing)/+page.svelte`):

```ts
import { expect, test } from '@playwright/test';

test.describe('home page', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');
	});

	test('renders the hero', async ({ page }) => {
		await expect(
			page.getByRole('heading', { name: 'Svelte Engineering Standard' })
		).toBeVisible();
	});

	test('CTA shows a toast', async ({ page }) => {
		await page.getByRole('button', { name: 'Show a toast' }).click();
		await expect(page.getByRole('status')).toContainText('It works!');
	});

	test('CTA is keyboard-operable', async ({ page }) => {
		await page.keyboard.press('Tab');
		await expect(page.getByRole('button', { name: 'Show a toast' })).toBeFocused();
		await page.keyboard.press('Enter');
		await expect(page.getByRole('status')).toBeVisible();
	});
});
```

Runs unmodified on both projects. See [VISUAL_TESTING.md](VISUAL_TESTING.md) for
adding a screenshot check to a spec like this one.
