<!--
  Theme playground — a dev/design tool. Edit the semantic design tokens live
  (they apply as CSS custom properties on <html>, so the whole page restyles
  instantly), then copy the generated prompt and hand it to an agent to write the
  values into src/app.css. Pairs with docs/ui/setup/03-generate-tailwind-theme-prompt.md.

  This route is unlisted + noindex. Delete it if you don't want the tool in prod.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import Copy from '@lucide/svelte/icons/copy';
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import Seo from '$lib/components/Seo.svelte';
	import {
		Button,
		Badge,
		Alert,
		Switch,
		Input,
		Card,
		CardHeader,
		CardTitle,
		CardDescription,
		CardContent,
		toast
	} from '$lib/components/ui';

	// Which tokens to expose, grouped. These are the `:root` semantic tokens from
	// src/app.css; each maps to a Tailwind utility (bg-primary, text-foreground, …).
	const groups: { title: string; tokens: string[] }[] = [
		{ title: 'Brand', tokens: ['primary', 'primary-foreground', 'ring'] },
		{
			title: 'Surfaces & text',
			tokens: ['background', 'foreground', 'card', 'muted', 'muted-foreground', 'border']
		},
		{
			title: 'Accents',
			tokens: ['secondary', 'secondary-foreground', 'accent', 'accent-foreground']
		},
		{ title: 'Status', tokens: ['destructive', 'success', 'warning', 'info'] }
	];
	const allTokens = groups.flatMap((g) => g.tokens);

	// SSR placeholders (≈ the app.css light palette); reconciled to the real values
	// on mount so the tool always reflects the current tokens.
	const defaults: Record<string, string> = {
		primary: '#2f6bf6',
		'primary-foreground': '#ffffff',
		ring: '#2f6bf6',
		background: '#ffffff',
		foreground: '#0f172a',
		card: '#ffffff',
		muted: '#f1f5f9',
		'muted-foreground': '#64748b',
		border: '#e2e8f0',
		secondary: '#f1f5f9',
		'secondary-foreground': '#0f172a',
		accent: '#f1f5f9',
		'accent-foreground': '#0f172a',
		destructive: '#dc2626',
		success: '#16a34a',
		warning: '#f59e0b',
		info: '#0ea5e9'
	};

	let colors = $state<Record<string, string>>({ ...defaults });
	let radius = $state(0.625);
	let previewChecked = $state(true);

	const label = (t: string) => t.replace(/-/g, ' ');

	// Resolve any CSS colour string (hsl/rgb/hex) to #rrggbb via the browser.
	function toHex(css: string): string {
		const el = document.createElement('span');
		el.style.color = css;
		document.body.appendChild(el);
		const rgb = getComputedStyle(el).color;
		el.remove();
		const m = rgb.match(/\d+/g);
		if (!m) return '#000000';
		return (
			'#' +
			m
				.slice(0, 3)
				.map((n) => Number(n).toString(16).padStart(2, '0'))
				.join('')
		);
	}

	function readFromCss() {
		const cs = getComputedStyle(document.documentElement);
		for (const t of allTokens) {
			const raw = cs.getPropertyValue(`--${t}`).trim();
			if (raw) colors[t] = toHex(raw);
		}
		const r = parseFloat(cs.getPropertyValue('--radius'));
		if (!Number.isNaN(r)) radius = r;
	}

	onMount(readFromCss);

	function setColor(token: string, value: string) {
		colors[token] = value;
		document.documentElement.style.setProperty(`--${token}`, value);
	}
	function setRadius(value: number) {
		radius = value;
		document.documentElement.style.setProperty('--radius', `${value}rem`);
	}
	function reset() {
		for (const t of allTokens) document.documentElement.style.removeProperty(`--${t}`);
		document.documentElement.style.removeProperty('--radius');
		readFromCss();
		toast('Reverted to src/app.css defaults');
	}

	const cssBlock = $derived.by(() => {
		const lines = allTokens.map((t) => `  --${t}: ${colors[t]};`);
		return `:root {\n${lines.join('\n')}\n  --radius: ${radius}rem;\n}`;
	});

	const prompt = $derived(
		`I tuned these design tokens in the theme playground. Update \`src/app.css\` so they become the ` +
			`active palette: put the colours in the \`:root\` block (for the dark theme, adapt them in the ` +
			`\`.dark\` block instead), and set \`--radius\`. Keep the \`@theme inline\` mapping unchanged — ` +
			`only the raw token values change. Hex is fine, or convert to the file's existing \`hsl()\` format. ` +
			`Afterwards, verify WCAG AA contrast for each foreground/background pair and run \`pnpm check\`.\n\n` +
			'```css\n' +
			cssBlock +
			'\n```'
	);

	async function copy(text: string, what: string) {
		try {
			await navigator.clipboard.writeText(text);
			toast.success(`${what} copied`);
		} catch {
			toast.error('Clipboard unavailable', { description: 'Select the text and copy manually.' });
		}
	}
</script>

<Seo
	title="Theme playground"
	description="Live-edit the design tokens and generate a prompt to apply them."
	noindex
/>

<div class="mx-auto max-w-wide px-4 py-8 sm:px-6 lg:px-8">
	<header class="mb-8 flex flex-wrap items-center justify-between gap-4">
		<div>
			<h1 class="text-2xl font-semibold tracking-tight">Theme playground</h1>
			<p class="mt-1 max-w-prose text-sm text-muted-foreground">
				Edit the semantic tokens — everything on this page restyles live. When it looks right, copy
				the prompt and hand it to your agent to write the values into
				<code class="rounded bg-muted px-1 py-0.5 font-mono text-xs">src/app.css</code>.
			</p>
		</div>
		<div class="flex items-center gap-2">
			<Button variant="ghost" size="sm" onclick={reset}>
				<RotateCcw aria-hidden="true" /> Reset
			</Button>
			<a href={resolve('/')} class="text-sm font-medium text-primary hover:underline">Home</a>
		</div>
	</header>

	<div class="grid gap-8 lg:grid-cols-[20rem_1fr]">
		<!-- Controls -->
		<div class="flex flex-col gap-6">
			{#each groups as group (group.title)}
				<fieldset class="rounded-lg border border-border p-4">
					<legend class="px-1 text-sm font-medium">{group.title}</legend>
					<div class="mt-2 flex flex-col gap-3">
						{#each group.tokens as token (token)}
							<label class="flex items-center justify-between gap-3 text-sm">
								<span class="capitalize text-muted-foreground">{label(token)}</span>
								<span class="flex items-center gap-2">
									<span class="font-mono text-xs text-muted-foreground">{colors[token]}</span>
									<input
										type="color"
										value={colors[token]}
										oninput={(e) => setColor(token, e.currentTarget.value)}
										aria-label={label(token)}
										class="size-8 cursor-pointer rounded-md border border-border bg-transparent"
									/>
								</span>
							</label>
						{/each}
					</div>
				</fieldset>
			{/each}

			<fieldset class="rounded-lg border border-border p-4">
				<legend class="px-1 text-sm font-medium">Shape</legend>
				<label class="mt-2 flex flex-col gap-2 text-sm">
					<span class="flex items-center justify-between">
						<span class="text-muted-foreground">Radius</span>
						<span class="font-mono text-xs text-muted-foreground">{radius}rem</span>
					</span>
					<input
						type="range"
						min="0"
						max="1.5"
						step="0.025"
						value={radius}
						oninput={(e) => setRadius(Number(e.currentTarget.value))}
						class="w-full accent-primary"
						aria-label="Base radius"
					/>
				</label>
			</fieldset>
		</div>

		<!-- Preview + output -->
		<div class="flex flex-col gap-8">
			<section class="flex flex-col gap-6 rounded-lg border border-border p-6">
				<h2 class="text-sm font-medium text-muted-foreground">Live preview</h2>

				<div class="flex flex-wrap gap-3">
					<Button>Primary</Button>
					<Button variant="secondary">Secondary</Button>
					<Button variant="outline">Outline</Button>
					<Button variant="ghost">Ghost</Button>
					<Button variant="destructive">Destructive</Button>
				</div>

				<div class="flex flex-wrap items-center gap-2">
					<Badge>Default</Badge>
					<Badge variant="secondary">Secondary</Badge>
					<Badge variant="success">Success</Badge>
					<Badge variant="warning">Warning</Badge>
					<Badge variant="destructive">Error</Badge>
					<Badge variant="info">Info</Badge>
				</div>

				<div class="grid gap-4 sm:grid-cols-2">
					<Alert variant="success" title="Saved">Your changes are live.</Alert>
					<Alert variant="destructive" title="Heads up">Something needs attention.</Alert>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Card title</CardTitle>
						<CardDescription>Surfaces, borders, and radius come from the tokens.</CardDescription>
					</CardHeader>
					<CardContent class="flex flex-col gap-3">
						<Input placeholder="Input field" />
						<label class="flex items-center gap-2 text-sm">
							<Switch bind:checked={previewChecked} /> Toggle setting
						</label>
					</CardContent>
				</Card>
			</section>

			<section class="flex flex-col gap-3 rounded-lg border border-border p-6">
				<div class="flex flex-wrap items-center justify-between gap-2">
					<h2 class="text-sm font-medium text-muted-foreground">Generated prompt</h2>
					<div class="flex gap-2">
						<Button size="sm" variant="outline" onclick={() => copy(cssBlock, 'CSS')}>
							<Copy aria-hidden="true" /> Copy CSS
						</Button>
						<Button size="sm" onclick={() => copy(prompt, 'Prompt')}>
							<Copy aria-hidden="true" /> Copy prompt
						</Button>
					</div>
				</div>
				<textarea
					readonly
					rows="12"
					class="w-full resize-y rounded-md border border-input bg-muted/40 p-3 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					aria-label="Generated prompt"
					value={prompt}></textarea>
			</section>
		</div>
	</div>
</div>
