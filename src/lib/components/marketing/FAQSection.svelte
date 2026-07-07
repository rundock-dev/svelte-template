<!--
  FAQSection — accessible, zero-JS accordion built on native <details>/<summary>.
  Progressive enhancement: works with CSS disabled/JS disabled. Chevron rotates
  via the `open` attribute, no bits-ui needed for this one.
  Usage: <FAQSection items={[{ question: '...', answer: '...' }]} title="FAQ" />
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import { cn } from '$lib/utils/cn';

	interface FAQItem {
		question: string;
		answer: string;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'class'> {
		items: FAQItem[];
		title?: string;
		class?: string;
	}

	let { items, title, class: className, ...rest }: Props = $props();
</script>

<div class={cn('mx-auto max-w-prose px-4 py-16', className)} {...rest}>
	{#if title}
		<h2 class="mb-8 text-center text-3xl font-bold tracking-tight">{title}</h2>
	{/if}
	<div class="flex flex-col divide-y divide-border">
		{#each items as item (item.question)}
			<details class="group py-4">
				<summary
					class="marker:hidden flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm font-medium [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				>
					{item.question}
					<ChevronDown
						class="size-4 shrink-0 text-muted-foreground transition-transform duration-base ease-standard group-open:rotate-180"
						aria-hidden="true"
					/>
				</summary>
				<p class="mt-3 text-sm text-muted-foreground">{item.answer}</p>
			</details>
		{/each}
	</div>
</div>
