import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config. Standards + rules live in docs/quality/PLAYWRIGHT_STANDARD.md.
 *
 * Every UI-facing spec runs on BOTH a desktop and a mobile viewport — responsive
 * behaviour is not optional. Tests run against the production build (`build` +
 * `preview`) so we catch SSR/hydration issues the dev server would hide.
 */
export default defineConfig({
	testDir: 'tests/e2e',
	// Snapshots (visual tests) grouped per-platform so desktop/mobile never clash.
	snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}-{projectName}{ext}',

	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',

	use: {
		baseURL: 'http://localhost:4173',
		trace: 'on-first-retry',
		screenshot: 'only-on-failure'
	},

	projects: [
		{ name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
		{ name: 'mobile-chromium', use: { ...devices['Pixel 7'] } }
	],

	webServer: {
		command: 'pnpm run build && pnpm run preview',
		port: 4173,
		reuseExistingServer: !process.env.CI,
		timeout: 120_000
	}
});
