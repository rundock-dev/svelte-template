import type { Handle, HandleServerError } from '@sveltejs/kit';

/**
 * Baseline security response headers applied to every response. CSP is
 * intentionally NOT set here — configure it declaratively in svelte.config.js
 * (`kit.csp`) so SvelteKit can hash inline scripts. See
 * docs/security/FRONTEND_SECURITY_STANDARD.md.
 */
const securityHeaders: Record<string, string> = {
	'X-Content-Type-Options': 'nosniff',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'X-Frame-Options': 'DENY',
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	for (const [header, value] of Object.entries(securityHeaders)) {
		response.headers.set(header, value);
	}
	return response;
};

/**
 * Last-resort error handler. Log the technical detail server-side; return ONLY a
 * user-safe shape (App.Error in src/app.d.ts) to the client. Never leak stacks.
 * Wire your telemetry (Sentry, etc.) where the console.error is.
 */
export const handleError: HandleServerError = ({ error, event, status }) => {
	const code = status === 404 ? 'NOT_FOUND' : 'UNEXPECTED';
	console.error(`[${code}] ${event.route.id ?? event.url.pathname}:`, error);
	return {
		message: status === 404 ? 'That page could not be found.' : 'Something went wrong on our end.',
		code
	};
};
