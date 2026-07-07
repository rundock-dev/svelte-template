<!--
  Checkbox — bits-ui wrapper. Bindable `checked`; renders a check icon when on.
  bits-ui gives us the button semantics, ARIA, and keyboard toggling for free.
  Use: <Checkbox bind:checked /> or with name/value for form submission.
-->
<script lang="ts">
	import { Checkbox as CheckboxPrimitive, type WithoutChildrenOrChild } from 'bits-ui';
	import Check from '@lucide/svelte/icons/check';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChildrenOrChild<CheckboxPrimitive.RootProps> {
		class?: string;
	}

	let { checked = $bindable(false), class: className, ...rest }: Props = $props();
</script>

<CheckboxPrimitive.Root
	bind:checked
	class={cn(
		'peer inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-input shadow-xs transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:cursor-not-allowed disabled:opacity-50',
		'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
		className
	)}
	{...rest}
>
	{#snippet children({ checked })}
		{#if checked}
			<Check class="size-3.5" aria-hidden="true" />
		{/if}
	{/snippet}
</CheckboxPrimitive.Root>
