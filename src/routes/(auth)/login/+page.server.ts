import { fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { z } from 'zod';
import type { Actions } from './$types';

// Zod is the authoritative validator — the client hints, the server decides.
const loginSchema = z.object({
	email: z.email('Enter a valid email address.'),
	password: z.string().min(8, 'Password must be at least 8 characters.')
});

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const parsed = loginSchema.safeParse(Object.fromEntries(formData));

		if (!parsed.success) {
			// z.flattenError → { formErrors, fieldErrors } (zod 4 replaces .flatten()).
			const { fieldErrors } = z.flattenError(parsed.error);
			return fail(400, { errors: fieldErrors, email: String(formData.get('email') ?? '') });
		}

		// DEMO ONLY: a real app verifies credentials and sets a session cookie here,
		// then redirects. See docs/architecture/FORMS_STANDARD.md.
		redirect(303, resolve('/dashboard'));
	}
};
