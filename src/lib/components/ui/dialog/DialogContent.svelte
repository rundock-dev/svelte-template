<!-- DialogContent — portalled, centred panel with a built-in close button. -->
<script lang="ts">
	import { Dialog as DialogPrimitive, type WithoutChild } from 'bits-ui';
	import XIcon from '@lucide/svelte/icons/x';
	import { cn } from '$lib/utils/cn';
	import DialogOverlay from './DialogOverlay.svelte';

	interface Props extends WithoutChild<DialogPrimitive.ContentProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DialogPrimitive.Portal>
	<DialogOverlay />
	<DialogPrimitive.Content
		class={cn(
			'fixed left-1/2 top-1/2 z-modal grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4',
			'rounded-lg border border-border bg-popover p-6 text-popover-foreground shadow-lg',
			'transition-opacity duration-base ease-standard',
			'data-[state=open]:opacity-100 data-[state=closed]:opacity-0',
			className
		)}
		{...rest}
	>
		{@render children?.()}
		<DialogPrimitive.Close
			class="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none"
			aria-label="Close"
		>
			<XIcon class="size-4" aria-hidden="true" />
		</DialogPrimitive.Close>
	</DialogPrimitive.Content>
</DialogPrimitive.Portal>
