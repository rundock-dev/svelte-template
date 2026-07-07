# Error handling standard

The rule that governs everything below: **technical detail stays in server logs; only a
user-safe message ever reaches the client.** The shape of that message is fixed by
`App.Error` in `src/app.d.ts`:

```ts
interface Error {
	/** User-safe message rendered by +error.svelte. */
	message: string;
	/** Optional stable code for support/telemetry, e.g. "NOT_FOUND". */
	code?: string;
}
```

Nothing that reaches a browser — an error page, a toast, a form error — carries a stack
trace, a raw exception message, a SQL error, or a third-party API's internal wording. If you
catch something you didn't throw yourself, assume its `.message` is not fit for a user.

## The layers

| Layer                      | Carries                              | Shape                                                                                            |
| -------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Unexpected server error    | full detail, logged only             | thrown `Error`/exception → sanitised by `handleError` → `App.Error`                              |
| Expected error (`error()`) | a deliberate, already-safe message   | `error(status, body)` — `body` **is** `App.Error`, used as-is, does not go through `handleError` |
| Route-level                | the current page can't render at all | `+error.svelte`                                                                                  |
| Component-level            | one widget's own data failed to load | `ErrorState` (see [API_DATA_STANDARD.md](API_DATA_STANDARD.md))                                  |
| Form-level / field-level   | a submission was invalid or rejected | typed `fail()` → `FormError` (see [FORMS_STANDARD.md](FORMS_STANDARD.md))                        |
| Network                    | a client-side fetch failed           | `ApiError` with a pre-mapped message (see API_DATA_STANDARD.md)                                  |

## Unexpected errors: `handleError`

Anything thrown from `load`, an action, or a hook that isn't an `error()`/`redirect()` call
is "unexpected" and reaches `handleError` before the client sees anything:

```ts
// src/hooks.server.ts
import type { HandleServerError } from '@sveltejs/kit';

export const handleError: HandleServerError = ({ error, status, message }) => {
	const code = crypto.randomUUID();
	// Full detail — stack, cause, whatever the exception actually was — logged, never returned.
	console.error(`[${code}]`, status, message, error);

	if (status === 404) return { message: 'Page not found.', code: 'NOT_FOUND' };

	return { message: 'Something went wrong. Please try again.', code };
};
```

Rules for this function:

- **Never throw.** SvelteKit calls it precisely because something already went wrong; a
  throw here has nowhere left to go.
- **Never return `error` or any of its properties.** Only ever construct a fresh
  `App.Error` object from fixed, pre-written strings.
- Attach a `code` (a UUID, a request id, whatever you already log with) so a user can quote
  it in a support request without you needing their stack trace.

## Expected errors: `error()`

Use `error(status, body)` when the failure is a normal, anticipated outcome — not found,
forbidden, not authenticated — and you already know the safe message to show. Unlike an
uncaught exception, this **bypasses `handleError`**: the `body` you pass is already
`App.Error` and is used as-is.

```ts
// src/routes/(app)/projects/[id]/+page.server.ts
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const project = await locals.db.project.findUnique({ where: { id: params.id } });
	if (!project) error(404, { message: 'Project not found.', code: 'NOT_FOUND' });
	if (project.ownerId !== locals.user.id) error(403, { message: "You don't have access to this project." });
	return { project };
};
```

## Route-level: `+error.svelte`

SvelteKit renders the nearest `+error.svelte` up the route tree from where the error was
thrown. Add a root one — this repo doesn't have it yet:

```svelte
<!-- src/routes/+error.svelte -->
<script lang="ts">
	import { page } from '$app/state';
</script>

<section class="mx-auto flex max-w-content flex-col items-center gap-4 px-4 py-24 text-center">
	<h1 class="text-3xl font-bold">{page.status}</h1>
	<p class="text-muted-foreground">{page.error?.message}</p>
</section>
```

`page.error` (from `$app/state`) is typed as `App.Error | null` — that's the only field
guaranteed to exist; don't reach into it for anything beyond `message`/`code`. Add a nested
`+error.svelte` inside a route group only when that group needs different chrome around the
error (e.g. `(app)/+error.svelte` keeping the `AppShell` visible instead of falling back to
a bare page).

## Component-level: `ErrorState`

A route-level error page replaces the whole page — too heavy for "this one widget's fetch
failed but the rest of the page is fine". Use the `ErrorState` feedback component instead,
fed a message that's already been through `apiFetch`'s status mapping:

```svelte
{#if error}
	<ErrorState message={error} onretry={() => invalidate('app:widget')} />
{/if}
```

See [API_DATA_STANDARD.md](API_DATA_STANDARD.md) for `ErrorState`'s shape and the
loading/empty/error state pattern it's part of.

## Form-level and field-level errors

An action reports an expected validation/business failure with a typed `fail()`, not by
throwing — throwing would nuke the whole page instead of re-rendering the form with errors
attached:

```ts
return fail(400, { errors: { email: ['Enter a valid email address'] } });
```

The `form` prop this produces flows straight into `FormField`/`FormError`. Full worked
example: [FORMS_STANDARD.md](FORMS_STANDARD.md).

## Network errors

A client-triggered fetch (not a `load`) fails inside a try/catch at the call site — catch
`ApiError` specifically, show its already-safe `.message` via a toast or `ErrorState`, and
let anything that isn't an `ApiError` (a genuine bug) surface as a console error rather than
being swallowed:

```ts
try {
	await apiFetch(`/api/posts/${id}/like`, likeResponseSchema, { method: 'POST' });
} catch (err) {
	if (err instanceof ApiError) toast.error(err.message);
	else throw err; // not a fetch failure — don't hide a real bug behind a generic toast
}
```

## Rules

- User-safe message only, always. If you're not sure a string is safe to show, it isn't —
  write a new one.
- `handleError` never throws and never echoes the caught error back.
- `error()` for anticipated failures, a thrown/unhandled exception for genuine bugs — don't
  blur the two by wrapping every error path in `try { … } catch { error(500, …) }`.
- One `App.Error` shape everywhere. Don't invent a second error contract for forms or
  components — reuse `message`/`code`.
- Log with enough context to debug (status, route, a correlation id) — logging just
  `err.message` loses the stack trace you'll want at 2am.
