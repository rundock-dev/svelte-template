<!--
  Select — bits-ui single-select. Pass `items` ({ value, label, disabled? }[])
  and `bind:value`; renders a styled trigger + portalled dropdown with keyboard
  nav, typeahead, and ARIA from bits-ui. Use: <Select {items} bind:value placeholder="…" />.
-->
<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import Check from '@lucide/svelte/icons/check';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import { cn } from '$lib/utils/cn';

	interface Props {
		/** Options to choose from. */
		items: { value: string; label: string; disabled?: boolean }[];
		/** Two-way bound selected value. */
		value?: string;
		/** Shown in the trigger while nothing is selected. */
		placeholder?: string;
		disabled?: boolean;
		class?: string;
	}

	let { items, value = $bindable(), placeholder, disabled, class: className }: Props = $props();

	const selectedLabel = $derived(items.find((item) => item.value === value)?.label);
</script>

<SelectPrimitive.Root type="single" bind:value {items} {disabled}>
	<SelectPrimitive.Trigger
		class={cn(
			'flex h-10 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs transition-colors',
			'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
			'disabled:cursor-not-allowed disabled:opacity-50',
			className
		)}
	>
		<span
			class={cn('min-w-0 flex-1 truncate text-left', !selectedLabel && 'text-muted-foreground')}
		>
			{selectedLabel ?? placeholder}
		</span>
		<ChevronDown class="size-4 shrink-0 opacity-50" aria-hidden="true" />
	</SelectPrimitive.Trigger>

	<SelectPrimitive.Portal>
		<SelectPrimitive.Content
			class="z-dropdown max-h-64 min-w-32 overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md"
		>
			{#each items as item (item.value)}
				<SelectPrimitive.Item
					value={item.value}
					label={item.label}
					disabled={item.disabled}
					class={cn(
						'relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-3 text-sm outline-none select-none',
						'data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground',
						'data-[disabled]:pointer-events-none data-[disabled]:opacity-50'
					)}
				>
					{#snippet children({ selected })}
						<span class="min-w-0 flex-1 truncate">{item.label}</span>
						{#if selected}
							<Check class="size-4 shrink-0" aria-hidden="true" />
						{/if}
					{/snippet}
				</SelectPrimitive.Item>
			{/each}
		</SelectPrimitive.Content>
	</SelectPrimitive.Portal>
</SelectPrimitive.Root>
