<!-- DialogOverlay — the dimmed backdrop behind the dialog. Rendered by DialogContent. -->
<script lang="ts">
	import { Dialog as DialogPrimitive, type WithoutChildrenOrChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChildrenOrChild<DialogPrimitive.OverlayProps> {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<DialogPrimitive.Overlay
	class={cn(
		'fixed inset-0 z-overlay bg-foreground/50',
		'transition-opacity duration-base ease-standard',
		'data-[state=open]:opacity-100 data-[state=closed]:opacity-0',
		className
	)}
	{...rest}
/>
