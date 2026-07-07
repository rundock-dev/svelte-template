<!-- DropdownMenuContent — portalled, floating menu surface. -->
<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<DropdownMenuPrimitive.ContentProps> {
		class?: string;
	}

	let { class: className, sideOffset = 4, children, ...rest }: Props = $props();
</script>

<DropdownMenuPrimitive.Portal>
	<DropdownMenuPrimitive.Content
		{sideOffset}
		class={cn(
			'z-dropdown min-w-32 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md',
			'transition-opacity duration-fast ease-standard',
			'data-[state=open]:opacity-100 data-[state=closed]:opacity-0',
			className
		)}
		{...rest}
	>
		{@render children?.()}
	</DropdownMenuPrimitive.Content>
</DropdownMenuPrimitive.Portal>
