<!--
  LogoCloud — responsive row of partner/customer logos. Renders an <img> when
  `src` is given (grayscale by default, full colour on hover), otherwise falls
  back to the logo's name as muted text.
  Usage: <LogoCloud title="Trusted by" logos={[{ name: 'Acme', src: '/acme.svg' }]} />
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Logo {
		name: string;
		src?: string;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		logos: Logo[];
		title?: string;
		class?: string;
	}

	let { logos, title, class: className, ...rest }: Props = $props();
</script>

<div class={cn('mx-auto max-w-content px-4 py-16', className)} {...rest}>
	{#if title}
		<p class="mb-8 text-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
			{title}
		</p>
	{/if}
	<div class="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
		{#each logos as logo (logo.name)}
			{#if logo.src}
				<img
					src={logo.src}
					alt={logo.name}
					class="h-8 w-auto grayscale opacity-60 transition-opacity duration-base hover:opacity-100"
				/>
			{:else}
				<span class="text-lg font-semibold text-muted-foreground">{logo.name}</span>
			{/if}
		{/each}
	</div>
</div>
