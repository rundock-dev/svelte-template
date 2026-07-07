import { fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { z } from 'zod';
import type { Actions } from './$types';

const signupSchema = z.object({
	name: z.string().min(1, 'Enter your name.'),
	email: z.email('Enter a valid email address.'),
	password: z.string().min(8, 'Password must be at least 8 characters.')
});

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const parsed = signupSchema.safeParse(Object.fromEntries(formData));

		if (!parsed.success) {
			const { fieldErrors } = z.flattenError(parsed.error);
			return fail(400, {
				errors: fieldErrors,
				name: String(formData.get('name') ?? ''),
				email: String(formData.get('email') ?? '')
			});
		}

		// DEMO ONLY: create the account + session here in a real app.
		redirect(303, resolve('/dashboard'));
	}
};
