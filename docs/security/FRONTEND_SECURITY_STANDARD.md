# Frontend security standard

The rules below are the trust boundaries every page, load function, and form action in
this template must respect. Nothing here is optional — treat a violation as a bug, not
a style nit.

## Never expose secrets

- Anything read via `$env/static/private` (or `$env/dynamic/private`) is server-only —
  SvelteKit's build fails if you import it from a module that reaches the client.
  Anything read via `$env/static/public`/`$env/dynamic/public` **must** be prefixed
  `PUBLIC_` and is safe to ship to the browser, because it will be.
- Put secret-touching code (API keys, DB clients, third-party server SDKs) in
  `src/lib/server/` — SvelteKit statically forbids importing anything under `$lib/server`
  from client-reachable code (`.svelte` files, `+page.ts`, anything that isn't a
  `+page.server.ts`/`+layout.server.ts`/`+server.ts`/another `$lib/server` module). A
  file suffixed `.server.ts` outside that folder gets the same protection.

```ts
// src/lib/server/stripe.ts — only importable from +page.server.ts / +server.ts
import { STRIPE_SECRET_KEY } from '$env/static/private';
import Stripe from 'stripe';

export const stripe = new Stripe(STRIPE_SECRET_KEY);
```

- There's no `.env.example` yet because there are no secrets in this template. The
  first time you add one: add the real var to your local `.env` (already gitignored),
  add a placeholder line to a new `.env.example` (commit that one), and read it only
  from `src/lib/server/`.
- Never put a secret behind a `PUBLIC_` prefix "temporarily" — that's not a scoping
  mistake you can walk back once it's shipped to a browser; rotate the credential.

## Validate/verify server responses

Anything that didn't originate as a literal in your own source is untrusted: form
submissions, `fetch` JSON (including your own API), query params, webhook bodies. Parse
it with **zod** at the boundary and consume the inferred type downstream — never cast.
The full pattern (typed `load`, typed form `Actions`, `.parse` vs `.safeParse`) is
documented once in
[`../quality/TYPESCRIPT_STANDARD.md`](../quality/TYPESCRIPT_STANDARD.md#zod-for-all-external-input) —
this section is the security framing for the same rule: a `fetch` response or form body
is attacker-reachable input even when it comes from your own backend, because the
network path (or the backend itself, on another day) isn't something the frontend
controls.

```ts
import { z } from 'zod';

const userSchema = z.object({ id: z.string().uuid(), email: z.string().email() });

const res = await fetch('/api/user');
const user = userSchema.parse(await res.json()); // throws loud on a shape you didn't expect
```

## Escaping unsafe content

Svelte auto-escapes every `{expression}` in a template — this is why XSS is rare in
Svelte apps by default. `{@html}` is the one escape hatch, and it renders its string
**verbatim**, no escaping. Only reach for it when the content is either:

1. Written by you (a literal template string), or
2. Sanitised HTML from a trusted rendering pipeline (e.g. a markdown-to-HTML step you
   control), or
3. A narrow, hand-built string you compose yourself (e.g. the JSON-LD `<script>` tag in
   [`../marketing/SEO_STANDARD.md`](../marketing/SEO_STANDARD.md#structured-data-json-ld) —
   note even that trusted case escapes stray `<` to stop a `</script>` breakout).

Never pass raw user-supplied text (a comment, a bio, a CMS field editable by an
untrusted role) to `{@html}`. If you need to render rich text from such a source,
sanitise it first — a hand-rolled tag-stripping regex is not sanitisation. This is the
one case where reaching for a new dependency (e.g. `isomorphic-dompurify`) is the right
call over writing your own filter: HTML sanitisation has too many escape-the-parser
edge cases to hand-roll safely.

## Safe links

- Every `target="_blank"` anchor carries `rel="noopener noreferrer"` — without it the
  opened page gets a live `window.opener` handle back to yours (tab-nabbing).

```svelte
<a href="https://example.com" target="_blank" rel="noopener noreferrer">External</a>
```

- Every **internal** link goes through `resolve()` from `$app/paths`, never a bare
  string href:

```svelte
<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<a href={resolve('/pricing')}>Pricing</a>
```

`eslint-plugin-svelte`'s `svelte/no-navigation-without-resolve` rule enforces this —
`pnpm lint` fails on a raw internal `href`/`goto()`. It's not just style: `resolve()`
is what makes a route rename a compile-time-checked change instead of a silent dead
link, and it's the one place a redirect/base-path rewrite can be applied consistently.
This only applies to internal navigation — an external `href` is a plain string.

## Secure cookies

Set cookies from a `+page.server.ts`/`+server.ts`/`hooks.server.ts` via `cookies.set()`,
never `document.cookie`:

```ts
cookies.set('session', token, {
	path: '/',
	httpOnly: true, // not readable from client JS — the #1 XSS-to-session-theft mitigation
	secure: true, // HTTPS only; SvelteKit already forces this on non-localhost
	sameSite: 'lax', // 'strict' if the cookie never needs to survive a cross-site top-level nav
	maxAge: 60 * 60 * 24 * 7
});
```

Set all three (`httpOnly`, `secure`, `sameSite`) explicitly on every cookie you write —
don't rely on a framework default you haven't checked. Use `sameSite: 'strict'` unless
you have a concrete reason to relax it (e.g. an OAuth redirect flow needing the cookie
present on the return leg).

## Content Security Policy

`src/hooks.server.ts` already sets baseline response headers
(`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) —
deliberately **not** CSP, because CSP for a SvelteKit app belongs in `svelte.config.js`
so the framework can compute per-request nonces/hashes for the scripts and styles it
injects itself. Add it there when you're ready to lock the app down:

```js
// svelte.config.js
const config = {
	// ...
	kit: {
		adapter: adapter(),
		csp: {
			mode: 'auto',
			directives: {
				'default-src': ['self'],
				'script-src': ['self'],
				'style-src': ['self', 'unsafe-inline'],
				'img-src': ['self', 'data:', 'https:'],
				'font-src': ['self'],
				'connect-src': ['self'],
				'object-src': ['none'],
				'base-uri': ['self'],
				'form-action': ['self'],
				'frame-ancestors': ['none']
			}
		}
	}
};
```

- `mode: 'auto'` picks a nonce for dynamically-rendered responses and a hash for
  prerendered ones — nonces need a server generating a fresh value per request, which
  only exists under a non-static adapter. Once you pick a deployment target (see
  [`../architecture/SVELTEKIT_STANDARD.md`](../architecture/SVELTEKIT_STANDARD.md)),
  confirm `auto` resolved the way you expect for that adapter.
- `style-src 'unsafe-inline'` is a pragmatic starting point, not a permanent fixture:
  Tailwind's compiled output is an external stylesheet already covered by `'self'`, but
  any inline `style="…"` **attribute** (not a `<style>` block — SvelteKit's nonce covers
  those) still needs it. Sweep the codebase for `style=` attributes and drop this
  directive once there are none, relying on nonces instead.
- `frame-ancestors: ['none']` is the CSP-native replacement for the `X-Frame-Options`
  header already set in `hooks.server.ts` — keep both; `X-Frame-Options` is the fallback
  for the handful of browsers that don't honour `frame-ancestors`.
- Start in `reportOnly` (a top-level sibling to `directives` in the same shape) if you
  want to see violations logged before you enforce them.

## Auth route protection

Gate an entire route group with **one** server-only `load` in that group's
`+layout.server.ts` — never rely on a client-side check alone (it can't stop the
data from having been fetched, only from being rendered, and it can be bypassed by
anyone with devtools open).

```ts
// src/routes/(app)/+layout.server.ts
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	if (!locals.user) redirect(303, resolve('/login'));
	return { user: locals.user };
};
```

`locals.user` is populated once, in `handle` (`src/hooks.server.ts`), by verifying the
session cookie set above — decode/verify it there (signature, expiry), not in every
route that needs the user. Declare the shape in `src/app.d.ts`'s currently-commented
`interface Locals {}`:

```ts
interface Locals {
	user: { id: string; email: string } | null;
}
```

Every route under `(app)` inherits this guard automatically — that's the point of
putting it on the group's layout rather than duplicating the check per page. Full
route-group/layout conventions live in
[`../architecture/SVELTEKIT_STANDARD.md`](../architecture/SVELTEKIT_STANDARD.md).

## Dependency updates

- **`pnpm audit`** locally before a release and in CI — fail the build on a `high`/
  `critical` advisory with a fix available; triage (don't silently ignore) `moderate`.
- Add Dependabot (`.github/dependabot.yml`, not yet present) so version bumps show up as
  PRs instead of accumulating silently:

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: '/'
    schedule:
      interval: weekly
    open-pull-requests-limit: 10
    commit-message:
      prefix: 'chore(deps)'
    labels:
      - dependencies
    groups:
      minor-and-patch:
        update-types: ['minor', 'patch']
```

- Group minor/patch bumps (above) so routine updates land as one low-risk PR instead of
  a dozen; review major bumps individually.
- Keep `pnpm-lock.yaml` committed and don't hand-edit it — every dependency bump goes
  through `pnpm install`/`pnpm update` so the lockfile and `package.json` never drift.
