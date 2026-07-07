# `src/lib/server/`

**Purpose:** server-only code — anything that must never reach the client bundle
(database clients, secret-bearing API calls, session/token verification). SvelteKit
enforces the boundary: importing `$lib/server/*` from client-run code is a build error.

**Allowed here:** modules imported only from `+page.server.ts`, `+layout.server.ts`,
`+server.ts`, or `hooks.server.ts`.

**Not allowed here:** anything imported by a `.svelte` file or a `+page.ts`/`+layout.ts`
(those run on the client too) — that code belongs in `$lib/` or `$lib/utils/` instead.

**Naming:** lowercase-or-camelCase `.ts` files per concern, no barrel required yet (add
one, `server/index.ts`, once there's more than a couple of modules).

**Example:** currently empty — this README exists to document the boundary and keep the
directory tracked in git. First real usage: a session-verification helper called from
`hooks.server.ts` per the auth boundary in `docs/architecture/SVELTEKIT_STANDARD.md`.

Full rules: `docs/security/FRONTEND_SECURITY_STANDARD.md`.
