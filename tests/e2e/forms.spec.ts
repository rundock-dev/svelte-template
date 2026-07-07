import { test, expect } from '@playwright/test';

test('login surfaces server-side validation errors', async ({ page }) => {
	await page.goto('/login');
	// Valid email so native validation passes; short password fails the zod rule.
	await page.getByLabel('Email').fill('user@example.com');
	await page.getByLabel('Password').fill('short');
	await page.getByRole('button', { name: 'Sign in' }).click();

	await expect(page.getByText(/at least 8 characters/i)).toBeVisible();
	// Still on the login page — no redirect on invalid input.
	await expect(page).toHaveURL(/\/login$/);
});

test('login with valid input redirects to the dashboard', async ({ page }) => {
	await page.goto('/login');
	await page.getByLabel('Email').fill('user@example.com');
	await page.getByLabel('Password').fill('supersecret');
	await page.getByRole('button', { name: 'Sign in' }).click();

	await expect(page).toHaveURL(/\/dashboard$/);
	await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible();
});

test('signup validates a short password', async ({ page }) => {
	await page.goto('/signup');
	await page.getByLabel('Name').fill('Ada Lovelace');
	await page.getByLabel('Email').fill('ada@example.com');
	await page.getByLabel('Password').fill('short');
	await page.getByRole('button', { name: 'Create account' }).click();

	await expect(page.getByText(/at least 8 characters/i)).toBeVisible();
});

test('password reset shows a confirmation', async ({ page }) => {
	await page.goto('/reset');
	await page.getByLabel('Email').fill('user@example.com');
	await page.getByRole('button', { name: 'Send reset link' }).click();

	await expect(page.getByText(/check your email/i)).toBeVisible();
});
