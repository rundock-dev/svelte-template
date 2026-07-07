/** @type {import("prettier").Config} */
const config = {
	useTabs: true,
	singleQuote: true,
	trailingComma: 'none',
	printWidth: 100,
	plugins: ['prettier-plugin-svelte', 'prettier-plugin-tailwindcss'],
	overrides: [
		{ files: '*.svelte', options: { parser: 'svelte' } },
		// Don't reformat code inside Markdown ``` fences — doc snippets use `…`
		// pseudocode that isn't valid TS and crashes the embedded formatter.
		// (Scoped to *.md so prettier-plugin-svelte's <script> printing is unaffected.)
		{ files: '*.md', options: { embeddedLanguageFormatting: 'off' } }
	],
	tailwindStylesheet: './src/app.css'
};

export default config;
