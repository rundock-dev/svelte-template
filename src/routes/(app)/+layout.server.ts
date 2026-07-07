import type { LayoutServerLoad } from './$types';

/**
 * Auth boundary for the whole (app) group. This is the ONE place to enforce
 * "must be signed in" — every /(app) route inherits it.
 *
 * The redirect is commented out so the template's demo dashboard/settings render
 * out of the box. In a real app, populate `locals.user` from a verified session
 * cookie in hooks.server.ts, then enforce here:
 *
 *   import { redirect } from '@sveltejs/kit';
 *   if (!locals.user) redirect(303, `/login?redirectTo=${encodeURIComponent(url.pathname)}`);
 *
 * See docs/architecture/SVELTEKIT_STANDARD.md (auth boundaries).
 */
export const load: LayoutServerLoad = async ({ locals }) => {
	const user = locals.user ?? { name: 'Ada Lovelace', email: 'ada@example.com' };
	return { user };
};
