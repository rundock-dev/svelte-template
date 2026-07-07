# Forms standard

Native `<form>` + SvelteKit form actions + progressive enhancement. Zod validates on the
server — that's the only validation that's authoritative. Client-side constraints
(`required`, `type="email"`, `minlength`) are UX sugar, never trust them.

## The stack

| Layer                        | Does                                                                                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<form method="post">`       | works with JS disabled — full page reload, action runs, redirects/errors render normally                                                                      |
| `+page.server.ts` `actions`  | receives `FormData`, validates with zod, returns `fail()` or throws `redirect()`                                                                              |
| `use:enhance` (`$app/forms`) | intercepts the same submit, does it over `fetch`, no full reload, same `actions` code — this is what "progressive" means: the fallback is real, not a fiction |

Never build a form that only works with JS. `use:enhance` is progressive _enhancement_ of a
form that already works — remove it and the form must still submit successfully.

## Worked example: login

```ts
// src/routes/(auth)/login/+page.server.ts
import { z } from 'zod';
import { fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { Actions } from './$types';

const loginSchema = z.object({
	email: z.email('Enter a valid email address'),
	password: z.string().min(8, 'Password must be at least 8 characters')
});

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const parsed = loginSchema.safeParse(Object.fromEntries(formData));

		if (!parsed.success) {
			const { fieldErrors } = z.flattenError(parsed.error);
			return fail(400, { errors: fieldErrors, email: String(formData.get('email') ?? '') });
		}

		const session = await signIn(parsed.data); // your own auth call
		if (!session) {
			return fail(400, { errors: { password: ['Incorrect email or password.'] } });
		}

		cookies.set('session', session.token, {
			path: '/',
			httpOnly: true,
			secure: true,
			sameSite: 'lax'
		});
		redirect(303, resolve('/dashboard'));
	}
};
```

`z.flattenError(parsed.error)` (zod 4's replacement for the deprecated `.flatten()` method)
returns `{ formErrors: string[]; fieldErrors: { [key]?: string[] } }` — `fieldErrors` keys
line up with the schema's field names, and each field passes its first message to
`FormField`'s `error` prop below (`error?: string`, singular — one message shown at a time).

```svelte
<!-- src/routes/(auth)/login/+page.svelte -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { Input } from '$lib/components/ui';
	import { FormField, SubmitButton } from '$lib/components/forms';

	let { form } = $props();
	let submitting = $state(false);
</script>

<form
	method="post"
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			submitting = false;
			await update();
		};
	}}
>
	<FormField label="Email" error={form?.errors?.email?.[0]} required>
		{#snippet children({ id, describedBy, invalid })}
			<Input {id} aria-describedby={describedBy} {invalid} name="email" type="email" required value={form?.email ?? ''} />
		{/snippet}
	</FormField>

	<FormField label="Password" error={form?.errors?.password?.[0]} required>
		{#snippet children({ id, describedBy, invalid })}
			<Input {id} aria-describedby={describedBy} {invalid} name="password" type="password" required />
		{/snippet}
	</FormField>

	<SubmitButton loading={submitting}>Log in</SubmitButton>
</form>
```

## `FormField` / `FormHint` / `FormError`

`src/lib/components/forms/` is where these live. `Input`'s own doc comment already assumes
this shape: it renders only the control, and expects `FormField` to pass down `id`,
`aria-describedby`, and `invalid`.

```svelte
<!-- src/lib/components/forms/FormField.svelte -->
<!--
  FormField — accessible label + control + hint/error wiring. Wraps ANY control
  (Input, Textarea, Select…) via a children snippet that receives
  `{ id, describedBy, invalid }` to spread onto the control.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import FormHint from './FormHint.svelte';
	import FormError from './FormError.svelte';

	interface Props {
		label: string;
		hint?: string;
		error?: string;
		required?: boolean;
		children: Snippet<[{ id: string; describedBy: string | undefined; invalid: boolean }]>;
	}

	let { label, hint, error, required = false, children }: Props = $props();
	const id = $props.id();
	const showHint = $derived(!!hint && !error);
	const showError = $derived(!!error);
	const hintId = $derived(showHint ? `${id}-hint` : undefined);
	const errorId = $derived(showError ? `${id}-error` : undefined);
	const describedBy = $derived([hintId, errorId].filter(Boolean).join(' ') || undefined);
	const invalid = $derived(!!error);
</script>

<div class="space-y-2">
	<label for={id}>{label}{#if required}<span aria-hidden="true">*</span>{/if}</label>
	{@render children({ id, describedBy, invalid })}
	{#if showHint}<FormHint id={hintId}>{hint}</FormHint>{/if}
	{#if showError}<FormError id={errorId}>{error}</FormError>{/if}
</div>
```

`error` is a single string, not an array — pass the field's first message
(`fieldErrors.email?.[0]`), same as the worked example above. `hint` and `error` are
mutually exclusive: once a field has an error, its hint hides so the two don't crowd
each other under the control.

```svelte
<!-- src/lib/components/forms/FormError.svelte -->
<!-- FormError — inline field error message, text passed as children. FormField renders
     this automatically once `error` is set; use directly for standalone messages. -->
<script lang="ts">
	import type { Snippet } from 'svelte';
	interface Props {
		id?: string;
		children: Snippet;
	}
	let { id, children }: Props = $props();
</script>

<p {id} role="alert" class="text-sm text-destructive">{@render children()}</p>
```

`FormHint` has the same `id` + `children` shape (muted text, no `role="alert"`) for helper
copy shown before a field has an error.

Whole-form errors (not tied to a field, e.g. "Too many attempts, try again later") use the
same `FormError` directly, message as children —
`<FormError>{form?.errors?.formErrors?.[0]}</FormError>` — no field-scoped wrapper needed
for those.

## Pending state

Toggle a local `$state` boolean in the `use:enhance` callback — `true` before the request,
`false` once the result comes back (in the returned inner callback, before or after
`update()`, doesn't matter which). Wire it straight to `Button`'s `loading` prop, which
already disables the button and sets `aria-busy` — don't reimplement that.

## Success state

On `result.type === 'success'`, call `update()` (SvelteKit's default behaviour: re-run
`load`, reset the form) and layer a `toast.success(...)` on top if the user needs an
explicit confirmation beyond the page changing. For actions that redirect on success (like
login above), there is no success state to render — the redirect already replaced the page.

## Accessibility

- Every control has a `<label for>` — `FormField` generates the pairing via `$props.id()`,
  never hardcode an `id`.
- `aria-invalid` is set whenever the field has an error (`Input`, `Switch`, etc. already
  accept an `invalid` prop that sets it).
- `aria-describedby` points at the error paragraph's `id`, and only when there is one —
  don't point it at an empty/hidden element.
- Error text uses `role="alert"` so screen readers announce it without the user needing to
  navigate to it.

## Optional upgrade path: superforms + formsnap

Not installed, not default. Native forms + zod cover single-step forms with a handful of
fields with zero extra dependencies. Reach for
[`sveltekit-superforms`](https://superforms.rocks) + `formsnap` when a form has enough of
the following that hand-wiring `FormField`/`FormError` per field gets genuinely repetitive:

- many fields, or fields that are themselves arrays/nested objects,
- validation-as-you-type (not just on submit),
- client + server state kept in sync via a single typed schema (`superValidate` binds the
  same zod schema you already write for the action).

It's an addition to this pattern, not a replacement — it still uses SvelteKit actions and
your existing zod schemas underneath. Don't add it speculatively; add it when a specific
form is painful without it.
