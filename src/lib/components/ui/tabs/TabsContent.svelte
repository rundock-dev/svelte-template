<!-- TabsContent — the panel shown for a given `value`. -->
<script lang="ts">
	import { Tabs as TabsPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<TabsPrimitive.ContentProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<TabsPrimitive.Content
	class={cn(
		'mt-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		className
	)}
	{...rest}
>
	{@render children?.()}
</TabsPrimitive.Content>
