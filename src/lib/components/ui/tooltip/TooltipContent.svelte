<!-- TooltipContent — portalled, floating label positioned relative to the trigger. -->
<script lang="ts">
	import { Tooltip as TooltipPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<TooltipPrimitive.ContentProps> {
		class?: string;
	}

	let { class: className, sideOffset = 4, children, ...rest }: Props = $props();
</script>

<TooltipPrimitive.Portal>
	<TooltipPrimitive.Content
		{sideOffset}
		class={cn(
			'z-tooltip rounded-md border border-border bg-popover px-3 py-1.5 text-xs text-popover-foreground shadow-md',
			'transition-opacity duration-fast ease-standard',
			'data-[state=open]:opacity-100 data-[state=closed]:opacity-0',
			className
		)}
		{...rest}
	>
		{@render children?.()}
	</TooltipPrimitive.Content>
</TooltipPrimitive.Portal>
