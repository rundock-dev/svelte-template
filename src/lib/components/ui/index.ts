/**
 * Public API for UI primitives. Import everything from here:
 *   import { Button, Input, Card, CardHeader, toast } from '$lib/components/ui';
 *
 * When you add a component, add its export below (alphabetical within each group).
 * Keep this barrel flat — it is the one import path consumers should ever need.
 */

// --- Single-file primitives ---
export { default as Alert, alertVariants } from './Alert.svelte';
export type { AlertVariant } from './Alert.svelte';
export { default as Badge, badgeVariants } from './Badge.svelte';
export type { BadgeVariant } from './Badge.svelte';
export { default as Button, buttonVariants } from './Button.svelte';
export type { ButtonVariant, ButtonSize } from './Button.svelte';
export { default as Checkbox } from './Checkbox.svelte';
export { default as Input } from './Input.svelte';
export { default as Pagination } from './Pagination.svelte';
export { default as Select } from './Select.svelte';
export { default as Skeleton } from './Skeleton.svelte';
export { default as Switch } from './Switch.svelte';
export { default as Textarea } from './Textarea.svelte';

// --- Compound components (folder + parts + index.ts) ---
export * from './card';
export * from './dialog';
export * from './dropdown-menu';
export * from './radio-group';
export * from './table';
export * from './tabs';
export * from './toast';
export * from './tooltip';
