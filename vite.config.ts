import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

// Kit config (adapter, runes, preprocess) lives in svelte.config.js — the
// ecosystem-conventional place — so this file stays about Vite + Vitest only.
export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],

	test: {
		// A test with no assertion is a bug, not a pass.
		expect: { requireAssertions: true },
		// Unit tests only (node). Component testing is the documented optional
		// add-on — see docs/testing/UNIT_TESTING.md. Behaviour is covered by
		// Playwright (tests/e2e), so we keep the Vitest surface small and fast.
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'unit',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}', 'tests/unit/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
