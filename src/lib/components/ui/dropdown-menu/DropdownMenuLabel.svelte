<!-- DropdownMenuLabel — a non-interactive section heading (bits GroupHeading). -->
<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<DropdownMenuPrimitive.GroupHeadingProps> {
		class?: string;
	}

	let { class: className, children, ...rest }: Props = $props();
</script>

<DropdownMenuPrimitive.GroupHeading
	class={cn('px-2 py-1.5 text-sm font-semibold', className)}
	{...rest}
>
	{@render children?.()}
</DropdownMenuPrimitive.GroupHeading>
