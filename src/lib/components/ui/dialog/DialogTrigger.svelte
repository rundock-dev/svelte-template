<!-- DialogTrigger — the button that opens the dialog. Style it via `class` (e.g. buttonVariants). -->
<script lang="ts">
	import { Dialog as DialogPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<DialogPrimitive.TriggerProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DialogPrimitive.Trigger class={cn(className)} {...rest}>
	{@render children?.()}
</DialogPrimitive.Trigger>
