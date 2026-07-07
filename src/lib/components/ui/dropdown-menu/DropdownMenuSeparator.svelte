<!-- DropdownMenuSeparator — a thin divider between groups of items. -->
<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive, type WithoutChildrenOrChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChildrenOrChild<DropdownMenuPrimitive.SeparatorProps> {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();
</script>

<DropdownMenuPrimitive.Separator class={cn('-mx-1 my-1 h-px bg-border', className)} {...rest} />
