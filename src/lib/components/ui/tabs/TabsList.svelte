<!-- TabsList — the pill-shaped row that holds the TabsTriggers. -->
<script lang="ts">
	import { Tabs as TabsPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<TabsPrimitive.ListProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<TabsPrimitive.List
	class={cn(
		'inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground',
		className
	)}
	{...rest}
>
	{@render children?.()}
</TabsPrimitive.List>
