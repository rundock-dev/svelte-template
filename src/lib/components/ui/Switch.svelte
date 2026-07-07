<!--
  Switch — the canonical BITS-UI WRAPPER. Copy this shape for every interactive
  primitive (Dialog, Dropdown, Tabs, Tooltip, Select, Checkbox, Radio): import
  the bits-ui namespace as `<Name>Primitive`, style its parts with semantic
  tokens keyed off `data-[state=…]`, expose bindable state, and forward `class`
  + rest props. bits-ui gives us focus management, keyboard nav, and ARIA for free.
-->
<script lang="ts">
	import { Switch as SwitchPrimitive, type WithoutChildrenOrChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChildrenOrChild<SwitchPrimitive.RootProps> {
		class?: string;
	}

	let { checked = $bindable(false), class: className, ...rest }: Props = $props();
</script>

<SwitchPrimitive.Root
	bind:checked
	class={cn(
		'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:cursor-not-allowed disabled:opacity-50',
		'data-[state=checked]:bg-primary data-[state=unchecked]:bg-input',
		className
	)}
	{...rest}
>
	<SwitchPrimitive.Thumb
		class="pointer-events-none block size-5 rounded-full bg-background shadow-sm ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
	/>
</SwitchPrimitive.Root>
