<!-- TabsTrigger — one tab button. Requires a `value` matching its TabsContent. -->
<script lang="ts">
	import { Tabs as TabsPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<TabsPrimitive.TriggerProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<TabsPrimitive.Trigger
	class={cn(
		'inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all duration-base ease-standard',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:pointer-events-none disabled:opacity-50',
		'data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm',
		className
	)}
	{...rest}
>
	{@render children?.()}
</TabsPrimitive.Trigger>
