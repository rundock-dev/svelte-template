import { test, expect } from '@playwright/test';

const pages = [
	'/',
	'/features',
	'/pricing',
	'/login',
	'/signup',
	'/reset',
	'/dashboard',
	'/settings'
];

for (const path of pages) {
	test(`${path} has exactly one <h1>`, async ({ page }) => {
		await page.goto(path);
		await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
	});
}

test('the theme toggle exposes an accessible name', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('button', { name: /toggle dark mode/i })).toBeVisible();
});

test('login form is labelled and keyboard-navigable', async ({ page }) => {
	await page.goto('/login');
	const email = page.getByLabel('Email');
	const password = page.getByLabel('Password');

	await expect(email).toBeVisible();
	await expect(password).toBeVisible();

	await email.focus();
	await page.keyboard.press('Tab');
	await expect(password).toBeFocused();
});
