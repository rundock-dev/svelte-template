import { test, expect } from '@playwright/test';

test('app sidebar shows on desktop and hides on mobile', async ({ page, isMobile }) => {
	await page.goto('/dashboard');
	const sidebar = page.locator('aside');
	if (isMobile) {
		await expect(sidebar).toBeHidden();
	} else {
		await expect(sidebar).toBeVisible();
	}
});

test('pages have no horizontal overflow', async ({ page }) => {
	for (const path of ['/', '/pricing', '/dashboard', '/settings']) {
		await page.goto(path);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow, `horizontal overflow on ${path}`).toBeLessThanOrEqual(1);
	}
});
