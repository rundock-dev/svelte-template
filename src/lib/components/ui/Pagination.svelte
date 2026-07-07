<!--
  Pagination — accessible page-number nav. 1-based `page`/`total`. Reuses Button's
  variant styling (buttonVariants) rather than duplicating button CSS.
-->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Ellipsis from '@lucide/svelte/icons/ellipsis';
	// Import directly from the file (not the barrel) to avoid an index.ts import cycle.
	import { buttonVariants } from './Button.svelte';
	import { cn } from '$lib/utils/cn';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class' | 'onchange'> {
		/** Current page, 1-based. */
		page: number;
		/** Total number of pages. */
		total: number;
		/** Called with the requested page number. Named to avoid the native `onchange`. */
		onPageChange?: (page: number) => void;
		class?: string;
	}

	let { page, total, onPageChange, class: className, ...rest }: Props = $props();

	// ponytail: simple windowed compact-pagination algorithm (first, last, current±1,
	// ellipses for gaps) — the standard shape, no need for a config-driven layout.
	const items = $derived.by(() => {
		const list: (number | 'ellipsis')[] = [1];
		const start = Math.max(2, page - 1);
		const end = Math.min(total - 1, page + 1);

		if (start > 2) list.push('ellipsis');
		for (let p = start; p <= end; p++) list.push(p);
		if (end < total - 1) list.push('ellipsis');
		if (total > 1) list.push(total);

		return list;
	});
</script>

<nav aria-label="Pagination" class={cn('flex items-center gap-1', className)} {...rest}>
	<button
		type="button"
		class={buttonVariants({ variant: 'outline', size: 'icon' })}
		disabled={page <= 1}
		aria-disabled={page <= 1 || undefined}
		aria-label="Previous page"
		onclick={() => onPageChange?.(page - 1)}
	>
		<ChevronLeft aria-hidden="true" />
	</button>

	{#each items as item, i (i)}
		{#if item === 'ellipsis'}
			<span
				class="flex size-10 items-center justify-center text-muted-foreground"
				aria-hidden="true"
			>
				<Ellipsis class="size-4" />
			</span>
		{:else}
			<button
				type="button"
				class={buttonVariants({ variant: item === page ? 'primary' : 'outline', size: 'icon' })}
				aria-current={item === page ? 'page' : undefined}
				onclick={() => onPageChange?.(item)}
			>
				{item}
			</button>
		{/if}
	{/each}

	<button
		type="button"
		class={buttonVariants({ variant: 'outline', size: 'icon' })}
		disabled={page >= total}
		aria-disabled={page >= total || undefined}
		aria-label="Next page"
		onclick={() => onPageChange?.(page + 1)}
	>
		<ChevronRight aria-hidden="true" />
	</button>
</nav>
