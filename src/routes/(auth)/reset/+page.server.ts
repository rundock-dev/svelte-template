import { fail } from '@sveltejs/kit';
import { z } from 'zod';
import type { Actions } from './$types';

const resetSchema = z.object({
	email: z.email('Enter a valid email address.')
});

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const parsed = resetSchema.safeParse(Object.fromEntries(formData));

		if (!parsed.success) {
			const { fieldErrors } = z.flattenError(parsed.error);
			return fail(400, { errors: fieldErrors, email: String(formData.get('email') ?? '') });
		}

		// DEMO ONLY: send the reset email here. We always report success regardless
		// of whether the address exists — never leak which emails are registered.
		return { success: true };
	}
};
