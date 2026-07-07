// See https://svelte.dev/docs/kit/types#app.d.ts
// The `App.Error` shape is the ONLY error contract that reaches the client —
// keep it user-safe (no stack traces, no internal detail). See
// docs/architecture/ERROR_HANDLING.md.
declare global {
	namespace App {
		interface Error {
			/** User-safe message rendered by +error.svelte. */
			message: string;
			/** Optional stable code for support/telemetry, e.g. "NOT_FOUND". */
			code?: string;
		}
		interface Locals {
			/** The authenticated user, populated in hooks.server.ts from a session. */
			user?: { name: string; email: string };
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
