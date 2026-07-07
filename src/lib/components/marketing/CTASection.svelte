<!--
  CTASection — prominent closing banner. `actions` is a caller-supplied
  snippet (e.g. Button/anchor) so this component never hardcodes a route.
  Usage:
    <CTASection title="Ready to start?">
      {#snippet actions()}<a href="/signup" class={buttonVariants({ variant: 'secondary' })}>Sign up</a>{/snippet}
    </CTASection>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class'> {
		title: string;
		description?: string;
		actions?: Snippet;
		class?: string;
	}

	let { title, description, actions, class: className, ...rest }: Props = $props();
</script>

<section class={cn('mx-auto max-w-content px-4 py-16', className)} {...rest}>
	<div
		class="flex flex-col items-center gap-6 rounded-2xl bg-primary px-6 py-16 text-center text-primary-foreground sm:px-16 sm:py-20"
	>
		<h2 class="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
		{#if description}
			<p class="max-w-prose text-lg text-primary-foreground/80">{description}</p>
		{/if}
		{#if actions}
			<div class="flex flex-wrap items-center justify-center gap-3">
				{@render actions()}
			</div>
		{/if}
	</div>
</section>
