<!--
  DropdownMenu — accessible menu (bits-ui). Compose the parts:
    <DropdownMenu>
      <DropdownMenuTrigger>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={…}>Profile</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  This root only wires state — bits-ui supplies roving-focus keyboard nav,
  typeahead and ARIA menu semantics on the inner parts, all kept intact.
-->
<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';

	let { open = $bindable(false), ...rest }: DropdownMenuPrimitive.RootProps = $props();
</script>

<DropdownMenuPrimitive.Root bind:open {...rest} />
