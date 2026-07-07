import { test, expect } from '@playwright/test';

test('theme playground edits tokens and regenerates the prompt', async ({ page }) => {
	await page.goto('/theme');
	await expect(page.getByRole('heading', { level: 1, name: 'Theme playground' })).toBeVisible();

	const output = page.getByLabel('Generated prompt');
	await expect(output).toHaveValue(/:root \{/);
	await expect(output).toHaveValue(/--primary:/);

	// Changing a colour updates the generated prompt live.
	await page.getByLabel('primary', { exact: true }).fill('#ff0000');
	await expect(output).toHaveValue(/--primary: #ff0000/);

	// Changing the radius updates it too.
	await page.getByLabel('Base radius').fill('1');
	await expect(output).toHaveValue(/--radius: 1rem/);
});

test('theme playground copy button works', async ({ page, context, browserName }) => {
	test.skip(browserName !== 'chromium', 'clipboard permission is chromium-only here');
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.goto('/theme');

	await page.getByRole('button', { name: 'Copy prompt' }).click();
	const clip = await page.evaluate(() => navigator.clipboard.readText());
	expect(clip).toContain(':root {');
	expect(clip).toContain('--radius:');
});
