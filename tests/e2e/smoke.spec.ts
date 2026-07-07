import { test, expect } from '@playwright/test';

// Every route renders (HTTP < 400) and shows its single page <h1>.
const pages = [
	{ path: '/', heading: 'Ship products, not boilerplate' },
	{ path: '/features', heading: "Everything you need, nothing you don't" },
	{ path: '/pricing', heading: 'Simple, transparent pricing' },
	{ path: '/login', heading: 'Welcome back' },
	{ path: '/signup', heading: 'Create your account' },
	{ path: '/reset', heading: 'Reset your password' },
	{ path: '/dashboard', heading: 'Dashboard' },
	{ path: '/settings', heading: 'Settings' }
];

for (const { path, heading } of pages) {
	test(`${path} loads and shows its heading`, async ({ page }) => {
		const response = await page.goto(path);
		expect(response?.status() ?? 200).toBeLessThan(400);
		await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
	});
}

test('sitemap.xml is served as XML', async ({ request }) => {
	const res = await request.get('/sitemap.xml');
	expect(res.status()).toBe(200);
	expect(res.headers()['content-type']).toContain('xml');
	expect(await res.text()).toContain('<urlset');
});
