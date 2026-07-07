<!--
  TooltipProvider — REQUIRED wrapper for tooltips. Mount it once high in the tree
  (e.g. the root layout) so hover-open/close delays are shared across tooltips:
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>?</TooltipTrigger>
        <TooltipContent>Help text</TooltipContent>
      </Tooltip>
    </TooltipProvider>
-->
<script lang="ts">
	import { Tooltip as TooltipPrimitive } from 'bits-ui';

	let { ...rest }: TooltipPrimitive.ProviderProps = $props();
</script>

<TooltipPrimitive.Provider {...rest} />
