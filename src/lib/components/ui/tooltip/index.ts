// Compound component barrel. Import the whole set from one place:
//   import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '$lib/components/ui';
// NOTE: <TooltipProvider> must wrap any Tooltip usage (mount it once in the root layout).
export { default as TooltipProvider } from './TooltipProvider.svelte';
export { default as Tooltip } from './Tooltip.svelte';
export { default as TooltipTrigger } from './TooltipTrigger.svelte';
export { default as TooltipContent } from './TooltipContent.svelte';
