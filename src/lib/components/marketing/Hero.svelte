<!--
  Hero — marketing page hero banner. Composition-level: title/subtitle are plain
  strings, actions/media are caller-supplied snippets so callers control links
  (e.g. Button/anchor elements) without this component knowing any routes.
  Usage:
    <Hero title="Ship faster" subtitle="...">
      {#snippet actions()}<a href="/signup" class={buttonVariants()}>Get started</a>{/snippet}
    </Hero>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class'> {
		eyebrow?: string;
		title: string;
		subtitle?: string;
		actions?: Snippet;
		media?: Snippet;
		class?: string;
	}

	let { eyebrow, title, subtitle, actions, media, class: className, ...rest }: Props = $props();
</script>

<section
	class={cn(
		'mx-auto flex max-w-content flex-col items-center gap-6 px-4 py-16 text-center sm:py-24',
		className
	)}
	{...rest}
>
	{#if eyebrow}
		<p class="text-sm font-semibold uppercase tracking-wide text-primary">{eyebrow}</p>
	{/if}
	<h1 class="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
	{#if subtitle}
		<p class="max-w-prose text-lg text-muted-foreground">{subtitle}</p>
	{/if}
	{#if actions}
		<div class="flex flex-wrap items-center justify-center gap-3">
			{@render actions()}
		</div>
	{/if}
	{#if media}
		<div class="mt-8 w-full">
			{@render media()}
		</div>
	{/if}
</section>
