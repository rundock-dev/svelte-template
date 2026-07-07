import { test, expect } from '@playwright/test';

test('hero CTAs navigate (both viewports)', async ({ page }) => {
	await page.goto('/');
	// Scope to <main> so we hit the hero CTA, not the topbar's "Get started".
	await page.getByRole('main').getByRole('link', { name: 'Get started' }).click();
	await expect(page).toHaveURL(/\/signup$/);

	await page.goto('/');
	await page.getByRole('main').getByRole('link', { name: 'View pricing' }).click();
	await expect(page).toHaveURL(/\/pricing$/);
});

test('auth pages cross-link', async ({ page }) => {
	await page.goto('/login');
	await page.getByRole('link', { name: 'Create one' }).click();
	await expect(page).toHaveURL(/\/signup$/);

	await page.getByRole('link', { name: 'Log in' }).click();
	await expect(page).toHaveURL(/\/login$/);
});

test('top nav navigates (desktop)', async ({ page, isMobile }) => {
	test.skip(!!isMobile, 'top nav collapses on mobile');
	await page.goto('/');
	await page.getByRole('banner').getByRole('link', { name: 'Pricing' }).click();
	await expect(page).toHaveURL(/\/pricing$/);
});

test('app sidebar navigates (desktop)', async ({ page, isMobile }) => {
	test.skip(!!isMobile, 'sidebar is hidden on mobile');
	await page.goto('/dashboard');
	await page.getByRole('complementary').getByRole('link', { name: 'Settings' }).click();
	await expect(page).toHaveURL(/\/settings$/);
});
