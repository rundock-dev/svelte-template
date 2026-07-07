import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/**
 * SvelteKit configuration.
 *
 * `adapter-auto` picks a deployment target automatically. When you settle on a
 * host (Vercel, Netlify, Node, static, …) swap it for the specific adapter —
 * see docs/architecture/SVELTEKIT_STANDARD.md and docs/quality/PERFORMANCE_STANDARD.md.
 *
 * @type {import('@sveltejs/kit').Config}
 */
const config = {
	// vitePreprocess enables TypeScript (and PostCSS) inside <script>/<style> blocks.
	preprocess: vitePreprocess(),

	compilerOptions: {
		// Runes are mandatory in this template — see AI_RULES.md. Forcing them here
		// keeps every component on the same reactivity model.
		runes: true
	},

	kit: {
		adapter: adapter()
		// $lib is built in. Prefer `$lib/components/...` over custom aliases so the
		// import path always tells you where the code lives.
	}
};

export default config;
