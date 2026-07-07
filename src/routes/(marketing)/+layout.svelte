<!-- Marketing chrome: sticky topbar (brand, nav, actions, dark-mode toggle) + footer. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { mode, toggleMode } from 'mode-watcher';
	import Sun from '@lucide/svelte/icons/sun';
	import Moon from '@lucide/svelte/icons/moon';
	import { Topbar, Container } from '$lib/components/layout';
	import { buttonVariants } from '$lib/components/ui';
	import { cn } from '$lib/utils/cn';

	let { children }: { children: Snippet } = $props();

	const navLinks = [
		{ href: resolve('/features'), label: 'Features' },
		{ href: resolve('/pricing'), label: 'Pricing' }
	];
</script>

<Topbar>
	{#snippet brand()}
		<a href={resolve('/')} class="text-lg font-semibold tracking-tight">Northwind</a>
	{/snippet}
	{#snippet nav()}
		<!-- ponytail: links collapse below md; the mobile-nav upgrade is a hamburger
		     opening a Dialog/Sheet of these same links. Footer links cover it meanwhile. -->
		{#each navLinks as link (link.href)}
			<a
				href={link.href}
				class="hidden text-sm font-medium text-muted-foreground transition-colors duration-base hover:text-foreground md:inline-block"
			>
				{link.label}
			</a>
		{/each}
	{/snippet}
	{#snippet actions()}
		<button
			type="button"
			onclick={toggleMode}
			aria-label="Toggle dark mode"
			class={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}
		>
			{#if mode.current === 'dark'}
				<Sun aria-hidden="true" />
			{:else}
				<Moon aria-hidden="true" />
			{/if}
		</button>
		<a href={resolve('/login')} class={buttonVariants({ variant: 'ghost' })}>Log in</a>
		<a href={resolve('/signup')} class={buttonVariants({ variant: 'primary' })}>Get started</a>
	{/snippet}
</Topbar>

<main>
	{@render children()}
</main>

<footer class="border-t border-border">
	<Container>
		<div
			class="flex flex-col items-center gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between"
		>
			<p>&copy; {new Date().getFullYear()} Northwind, Inc. All rights reserved.</p>
			<div class="flex gap-6">
				<a
					href={resolve('/features')}
					class="transition-colors duration-base hover:text-foreground"
				>
					Features
				</a>
				<a href={resolve('/pricing')} class="transition-colors duration-base hover:text-foreground">
					Pricing
				</a>
			</div>
		</div>
	</Container>
</footer>
