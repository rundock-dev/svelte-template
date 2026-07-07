<!-- TooltipTrigger — the element the tooltip is anchored to. Style it via `class`. -->
<script lang="ts">
	import { Tooltip as TooltipPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<TooltipPrimitive.TriggerProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<TooltipPrimitive.Trigger class={cn(className)} {...rest}>
	{@render children?.()}
</TooltipPrimitive.Trigger>
