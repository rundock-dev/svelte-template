import { test, expect } from '@playwright/test';

// Visual regression on the two most important screens, on each project's
// viewport (desktop + mobile). Baselines are platform-specific — regenerate with
// `pnpm test:e2e --update-snapshots` when the design changes intentionally.
// See docs/testing/VISUAL_TESTING.md.
const screens = [
	{ path: '/', name: 'home' },
	{ path: '/dashboard', name: 'dashboard' }
];

for (const { path, name } of screens) {
	test(`${name} looks right`, async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto(path);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

		await expect(page).toHaveScreenshot(`${name}.png`, {
			fullPage: true,
			animations: 'disabled',
			// Footer contains the current year — mask it so the year rolling over
			// doesn't break the baseline.
			mask: [page.locator('footer')]
		});
	});
}
