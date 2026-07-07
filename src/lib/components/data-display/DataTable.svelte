<!--
  DataTable — self-contained typed table. Pass `columns` + `rows`; override a
  cell's markup with the `cell` snippet, or let it fall back to `String(value)`.
  Renders its own <table> — it does not use the ui/table primitives.
-->
<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';
	import type { HTMLTableAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils/cn';

	interface Column {
		key: keyof T & string;
		header: string;
		align?: 'left' | 'right' | 'center';
	}

	interface Props extends Omit<HTMLTableAttributes, 'class'> {
		columns: Column[];
		rows: T[];
		caption?: string;
		/** Message shown when `rows` is empty. */
		empty?: string;
		class?: string;
		cell?: Snippet<[{ row: T; column: Column }]>;
	}

	let {
		columns,
		rows,
		caption,
		empty = 'No data',
		class: className,
		cell,
		...rest
	}: Props = $props();

	const alignClass: Record<NonNullable<Column['align']>, string> = {
		left: 'text-left',
		right: 'text-right',
		center: 'text-center'
	};
</script>

<div class="w-full overflow-x-auto">
	<table class={cn('w-full text-sm', className)} {...rest}>
		{#if caption}
			<caption class="mt-4 text-sm text-muted-foreground">{caption}</caption>
		{/if}
		<thead>
			<tr class="border-b border-border">
				{#each columns as column (column.key)}
					<th
						scope="col"
						class={cn(
							'h-10 px-2 font-medium text-muted-foreground',
							alignClass[column.align ?? 'left']
						)}
					>
						{column.header}
					</th>
				{/each}
			</tr>
		</thead>
		<tbody class="[&_tr:last-child]:border-0">
			{#if rows.length === 0}
				<tr>
					<td colspan={columns.length} class="p-6 text-center text-muted-foreground">
						{empty}
					</td>
				</tr>
			{:else}
				{#each rows as row, i (i)}
					<tr class="border-b border-border transition-colors hover:bg-muted/50">
						{#each columns as column (column.key)}
							<td class={cn('p-2 align-middle', alignClass[column.align ?? 'left'])}>
								{#if cell}
									{@render cell({ row, column })}
								{:else}
									{String(row[column.key])}
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			{/if}
		</tbody>
	</table>
</div>
