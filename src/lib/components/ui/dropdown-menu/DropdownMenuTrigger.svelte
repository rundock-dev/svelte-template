<!-- DropdownMenuTrigger — the button that toggles the menu. Style it via `class`. -->
<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<DropdownMenuPrimitive.TriggerProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DropdownMenuPrimitive.Trigger class={cn(className)} {...rest}>
	{@render children?.()}
</DropdownMenuPrimitive.Trigger>
