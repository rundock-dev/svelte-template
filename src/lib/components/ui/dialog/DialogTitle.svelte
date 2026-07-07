<!-- DialogTitle — the dialog's accessible heading (bits wires aria-labelledby). -->
<script lang="ts">
	import { Dialog as DialogPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<DialogPrimitive.TitleProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DialogPrimitive.Title
	class={cn('text-lg font-semibold leading-none tracking-tight', className)}
	{...rest}
>
	{@render children?.()}
</DialogPrimitive.Title>
