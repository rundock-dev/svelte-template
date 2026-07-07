import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind classes with correct conflict resolution.
 *
 * `clsx` handles conditional/array/object class inputs; `twMerge` ensures a
 * later utility wins over an earlier conflicting one (e.g. `px-2 px-4` → `px-4`).
 * Every component uses this to combine base variants with caller `class` props.
 *
 * @example cn('px-2 py-1', condition && 'px-4', className)
 */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
