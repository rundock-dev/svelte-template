<!--
  Topbar — sticky app top bar. Brand left, nav next to it, actions right.
    <Topbar>
      {#snippet brand()}<a href={homeHref}>Acme</a>{/snippet}
      {#snippet nav()}...{/snippet}
      {#snippet actions()}<Button>Sign out</Button>{/snippet}
    </Topbar>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class'> {
		class?: string;
		brand?: Snippet;
		nav?: Snippet;
		actions?: Snippet;
	}

	let { class: className, brand, nav, actions, ...rest }: Props = $props();
</script>

<header
	class={cn(
		'sticky top-0 z-sticky flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur sm:px-6 lg:px-8',
		className
	)}
	{...rest}
>
	{#if brand}
		<div class="flex shrink-0 items-center">
			{@render brand()}
		</div>
	{/if}
	{#if nav}
		<nav class="flex flex-1 items-center gap-4">
			{@render nav()}
		</nav>
	{/if}
	{#if actions}
		<div class="flex shrink-0 items-center gap-2">
			{@render actions()}
		</div>
	{/if}
</header>
