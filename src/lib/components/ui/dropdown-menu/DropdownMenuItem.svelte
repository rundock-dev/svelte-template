<!-- DropdownMenuItem — a selectable row. Pass `onSelect` for the action, `disabled` to disable. -->
<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<DropdownMenuPrimitive.ItemProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DropdownMenuPrimitive.Item
	class={cn(
		'relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden',
		'data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
		'[&_svg]:size-4 [&_svg]:shrink-0',
		className
	)}
	{...rest}
>
	{@render children?.()}
</DropdownMenuPrimitive.Item>
