<!-- DialogDescription — supporting text under the title (bits wires aria-describedby). -->
<script lang="ts">
	import { Dialog as DialogPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<DialogPrimitive.DescriptionProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DialogPrimitive.Description class={cn('text-sm text-muted-foreground', className)} {...rest}>
	{@render children?.()}
</DialogPrimitive.Description>
