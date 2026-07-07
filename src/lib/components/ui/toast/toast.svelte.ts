/**
 * Toast store — the canonical shared-client-state pattern (Svelte 5 runes in a
 * `.svelte.ts` module). This is the ONLY kind of global store this template
 * encourages: transient UI state with no server duplication. See
 * docs/architecture/STATE_MANAGEMENT.md.
 *
 * Usage from anywhere (event handlers, load errors, form results):
 *   import { toast } from '$lib/components/ui';
 *   toast.success('Saved', { description: 'Your changes are live.' });
 */
export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
	id: string;
	title: string;
	description?: string;
	variant: ToastVariant;
	/** ms before auto-dismiss; 0 keeps it until dismissed. */
	duration: number;
}

export interface ToastOptions {
	description?: string;
	duration?: number;
}

// Reactive list the Toaster renders. Mutated in place (push/splice) so the
// exported binding stays stable across modules.
export const toasts = $state<ToastItem[]>([]);

let counter = 0;

function push(variant: ToastVariant, title: string, options: ToastOptions = {}): string {
	const id = `toast-${++counter}`;
	toasts.push({
		id,
		title,
		description: options.description,
		variant,
		duration: options.duration ?? 5000
	});
	return id;
}

export function dismissToast(id: string): void {
	const index = toasts.findIndex((t) => t.id === id);
	if (index !== -1) toasts.splice(index, 1);
}

/** `toast('…')` for a neutral message; `.success/.error/.warning/.info` for variants. */
export const toast = Object.assign(
	(title: string, options?: ToastOptions) => push('default', title, options),
	{
		success: (title: string, options?: ToastOptions) => push('success', title, options),
		error: (title: string, options?: ToastOptions) => push('error', title, options),
		warning: (title: string, options?: ToastOptions) => push('warning', title, options),
		info: (title: string, options?: ToastOptions) => push('info', title, options),
		dismiss: dismissToast
	}
);
