<!--
  RadioGroup — bits-ui wrapper (root). Bindable `value`; stacks RadioGroupItem
  children vertically. Pair each item with a <label> for its text. bits-ui
  provides roving-tabindex keyboard nav and ARIA for the group.
-->
<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<RadioGroupPrimitive.RootProps> {
		class?: string;
	}

	let { value = $bindable(), class: className, children, ...rest }: Props = $props();
</script>

<RadioGroupPrimitive.Root bind:value class={cn('flex flex-col gap-2', className)} {...rest}>
	{@render children?.()}
</RadioGroupPrimitive.Root>
