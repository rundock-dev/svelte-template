# SvelteKit routing & data standard

How routes, layouts, loading, actions, hooks, and server boundaries are organised in this
template. Read this before adding any route.

## Route groups

Three groups, each with its own layout and its own rules. Groups never appear in the URL —
`src/routes/(app)/dashboard/+page.svelte` serves `/dashboard`.

| Group         | Purpose                               | Auth                                     | Chrome                      |
| ------------- | ------------------------------------- | ---------------------------------------- | --------------------------- |
| `(marketing)` | Public pages — landing, pricing, blog | none                                     | marketing nav/footer        |
| `(app)`       | The authenticated product             | guarded in a layout server load          | `AppShell` (Sidebar/Topbar) |
| `(auth)`      | Login, signup, forgot-password        | redirect away _if already_ authenticated | minimal/centered            |

All three groups exist in this repo — `(marketing)` (home/pricing/features), `(app)`
(dashboard/settings behind a layout guard), and `(auth)` (login/signup/reset). Follow the
established shape below; copy it exactly rather than improvising a different layout.

```
src/routes/
├── +layout.svelte           # root: app.css, ModeWatcher, Toaster — already there
├── +error.svelte            # root fallback error page — ADD THIS (see ERROR_HANDLING.md)
├── (marketing)/
│   ├── +layout.svelte       # marketing chrome
│   └── +page.svelte
├── (app)/
│   ├── +layout.server.ts    # auth guard, see "Auth boundaries" below
│   ├── +layout.svelte       # <AppShell>{@render children()}</AppShell>
│   └── dashboard/
│       └── +page.svelte
└── (auth)/
    ├── +layout.svelte
    └── login/
        ├── +page.server.ts  # form action, see FORMS_STANDARD.md
        └── +page.svelte
```

## Server load vs universal load

A route can have `+page.server.ts` (or `+layout.server.ts`) **and/or** `+page.ts` (or
`+layout.ts`). Pick based on what the load needs, not habit.

|              | Server load (`+page.server.ts`)                                                         | Universal load (`+page.ts`)                                                                                                 |
| ------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Runs         | server only                                                                             | server on first request (SSR), then in the **browser** on every client-side navigation                                      |
| Can access   | `locals`, `cookies`, env secrets, DB, any `$lib/server` module                          | `fetch`, public env, `parent()`, nothing server-only                                                                        |
| Return value | must be devalue-serializable (plain data)                                               | anything — component references, class instances, Maps                                                                      |
| Typical use  | auth checks, reading/setting cookies, DB reads, calling a private API with a secret key | calling a public API, deriving/combining data, anything that benefits from re-running client-side without a full round trip |

Rule of thumb: **default to a server load.** Reach for a universal load only when you have a
concrete reason (client-only recompute, returning a non-serializable value).

```ts
// src/routes/(app)/dashboard/+page.server.ts
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// locals.user was set by hooks.server.ts + the (app) layout guard.
	return { projects: await locals.db.project.findMany({ where: { ownerId: locals.user.id } }) };
};
```

```ts
// src/routes/(app)/dashboard/+page.ts — only if you need client-side re-run
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => {
	const { projects } = await parent();
	return { recentProjects: projects.slice(0, 5) };
};
```

Both run before the page renders (SSR) and both re-run on client-side navigation into the
route — the difference is _where_ they're allowed to run and what they're allowed to touch.

## Form actions

Actions live only in `+page.server.ts`, next to (or instead of) `load`. Full worked example
with validation: [FORMS_STANDARD.md](FORMS_STANDARD.md). Shape:

```ts
// src/routes/(auth)/login/+page.server.ts
import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		// ... validate, sign in ...
		if (/* invalid */ false) return fail(400, { message: 'Invalid credentials.' });
		cookies.set('session', 'token', { path: '/', httpOnly: true, secure: true, sameSite: 'lax' });
		redirect(303, resolve('/dashboard'));
	}
};
```

Multiple named actions (`?/register`, `?/resend`) are exported as extra keys on the same
object instead of `default`.

## Hooks (`src/hooks.server.ts`)

This repo ships one: `hooks.server.ts` sets baseline security headers (`handle`) and
returns a user-safe error shape (`handleError`). Extend it when you add auth, request
logging, or more sanitising. `handle` runs on every request; compose multiple concerns with
`sequence()` rather than one giant function.

```ts
// src/hooks.server.ts
import { sequence } from '@sveltejs/kit/hooks';
import type { Handle, HandleServerError } from '@sveltejs/kit';

const auth: Handle = async ({ event, resolve }) => {
	const session = event.cookies.get('session');
	event.locals.user = session ? await lookupUser(session) : null;
	return resolve(event);
};

export const handle = sequence(auth);

export const handleError: HandleServerError = ({ error, status }) => {
	console.error(status, error); // full detail server-side only
	return { message: 'Something went wrong.' }; // App.Error — see ERROR_HANDLING.md
};
```

`handle` is the only place request-scoped `locals` gets populated — never set `locals` from
inside a `load` function.

## Server-only modules

Two ways to make a module server-only; use both together:

- **Path:** anything under `$lib/server/**` (e.g. `$lib/server/db.ts`).
- **Suffix:** any file ending `.server.ts` (works outside `$lib/server` too, e.g.
  `+page.server.ts`).

SvelteKit throws a build error if client-reachable code imports either. That error is the
safety net, not the plan — never import `$lib/server/*` from a `.svelte` file or a universal
`+page.ts` in the first place.

```ts
// src/lib/server/db.ts — does not exist yet, add when you wire a real database
import { DATABASE_URL } from '$env/static/private';
export const db = createClient(DATABASE_URL);
```

## Environment variables

| Module                 | Values                          | Available in        | Use for                                            |
| ---------------------- | ------------------------------- | ------------------- | -------------------------------------------------- |
| `$env/static/private`  | build-time, no `PUBLIC_` prefix | server modules only | secrets known at build time (API keys, DB URL)     |
| `$env/dynamic/private` | runtime, no `PUBLIC_` prefix    | server modules only | secrets that change per-deploy without a rebuild   |
| `$env/static/public`   | build-time, `PUBLIC_` prefix    | anywhere            | non-secret config baked in at build (analytics ID) |
| `$env/dynamic/public`  | runtime, `PUBLIC_` prefix       | anywhere            | non-secret config resolved at request time         |

Never import a `private` module from a `.svelte` file or `+page.ts` — the build will refuse
it, and that's correct. If a value needs to reach the client, it must be `PUBLIC_`-prefixed
and read through a `public` module, on purpose.

## SSR/CSR rules

Both are on by default and should stay on. Per-route escape hatches exist
(`export const ssr = false` / `export const csr = false` in `+page.ts`/`+layout.ts`) for a
page that only makes sense client-side (a canvas editor, a browser-extension-only view) —
treat them as rare exceptions, not defaults, since disabling either loses you either
first-paint speed or progressive enhancement.

## Hydration safety

The server-rendered HTML and the client's first render must match, or Svelte throws a
hydration mismatch. Guard anything that differs between environments:

```svelte
<script lang="ts">
	import { browser } from '$app/environment';
	// Never call Date.now()/Math.random() directly in markup — SSR and CSR would disagree.
	let now = $state(browser ? Date.now() : 0);
</script>
```

Anything truly browser-only (measuring the DOM, `window`, a client-only library) belongs in
`onMount`, not in template expressions evaluated during render.

## Error boundaries

`+error.svelte` at any route segment catches errors thrown by that segment's (or a deeper
segment's) `load`/action; SvelteKit walks up to the nearest one. This repo ships a root
`src/routes/+error.svelte` as the final fallback (it renders `feedback/ErrorState`); add
segment-level ones where a group needs a tailored message. The only shape that reaches it is
`App.Error` (`src/app.d.ts`) — see
[ERROR_HANDLING.md](ERROR_HANDLING.md) for the full layered model and `handleError` usage.

## Redirects

`redirect(status, location)` thrown from a `load` or action ends the response immediately.
Build the target with `resolve()` so a route rename can't silently break it:

```ts
import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';

redirect(303, resolve('/dashboard'));
```

## Cookies

Read/write only where you have a `RequestEvent` — a server load, an action, or a hook.
Always set `httpOnly`, `secure`, `sameSite`, and an explicit `path`:

```ts
cookies.set('session', token, { path: '/', httpOnly: true, secure: true, sameSite: 'lax' });
```

## Auth boundaries — protecting `(app)`

Guard the whole group once, in its layout server load, not per-page:

```ts
// src/routes/(app)/+layout.server.ts
import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals }) => {
	if (!locals.user) redirect(303, resolve('/login'));
	return { user: locals.user };
};
```

This depends on `hooks.server.ts` populating `event.locals.user` (above) and on declaring
the shape in `src/app.d.ts`:

```ts
// inside declare global { namespace App { … } } — uncomment and fill in when you add auth
interface Locals {
	user: { id: string; email: string } | null;
}
```

## Rules

- **Server-only code only in server modules.** `$lib/server/**` or `*.server.ts` — no
  exceptions, no "just this once" import from a `.svelte` file.
- **Keep load functions typed.** Always `PageLoad`/`PageServerLoad`/`LayoutLoad`/
  `LayoutServerLoad` from `./$types`, never hand-written return types.
- **Page components are composition only.** A `+page.svelte` wires props + primitives
  together; it does not contain business logic, fetch calls, or validation — those live in
  `load`/actions/`$lib`.
- **Extract reusable logic to `$lib`.** If two routes need the same helper, it belongs in
  `$lib`, not copy-pasted.
- **Avoid unnecessary client state.** See [STATE_MANAGEMENT.md](STATE_MANAGEMENT.md) — data
  the server already loaded doesn't need a client store on top of it.
- **Prefer progressive enhancement.** Forms must work with JS disabled first, then get
  `use:enhance` layered on. See [FORMS_STANDARD.md](FORMS_STANDARD.md).
- **Internal links use `resolve()` from `$app/paths`.** ESLint's
  `svelte/no-navigation-without-resolve` rejects a raw `href="/dashboard"` or
  `goto('/dashboard')` — always `href={resolve('/dashboard')}` / `goto(resolve('/dashboard'))`.
