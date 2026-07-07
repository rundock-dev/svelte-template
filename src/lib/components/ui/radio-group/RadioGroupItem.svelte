<!--
  RadioGroupItem — bits-ui wrapper (item). One selectable circle; give it a
  unique `value`. Shows a filled inner dot when selected. Nest inside RadioGroup.
-->
<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive, type WithoutChildrenOrChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChildrenOrChild<RadioGroupPrimitive.ItemProps> {
		class?: string;
	}

	let { value, class: className, ...rest }: Props = $props();
</script>

<RadioGroupPrimitive.Item
	{value}
	class={cn(
		'inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-input shadow-xs transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:cursor-not-allowed disabled:opacity-50',
		'data-[state=checked]:border-primary',
		className
	)}
	{...rest}
>
	{#snippet children({ checked })}
		{#if checked}
			<span class="size-2 rounded-full bg-primary" aria-hidden="true"></span>
		{/if}
	{/snippet}
</RadioGroupPrimitive.Item>
