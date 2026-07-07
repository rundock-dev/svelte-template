# Prompt: create an auth flow

Copy the block below for login/signup/password-reset pages under the `(auth)` route
group.

---

You are building an authentication flow in the SvelteKit template in this repo, under
`src/routes/(auth)/`. Read `docs/security/FRONTEND_SECURITY_STANDARD.md`,
`docs/architecture/ERROR_HANDLING.md`, `docs/architecture/FORMS_STANDARD.md`, and
`docs/quality/TYPESCRIPT_STANDARD.md` before writing any code. Auth is a trust
boundary — treat every rule here as non-negotiable, not a style preference.

## Flow

- **Pages needed:** `<e.g. login, signup, forgot-password, reset-password>`
- **Session mechanism:** `<cookie-based session via a backend API | third-party auth provider | other — state what exists today>`
- **Post-auth redirect:** `<e.g. /(app)/dashboard>`

## Steps

1. **Every credential submission is a form `Actions` handler** in `+page.server.ts`,
   validated with a `zod` schema (`email`, `password` min length, etc.) before any
   auth call — never trust raw `formData`.
2. **Error messages never reveal which part was wrong.** "Invalid email or password,"
   not "no account with that email" or "incorrect password" — the latter lets an
   attacker enumerate valid accounts. This applies to login; a signup email-already-
   registered case needs judgement (some products intentionally disclose this) — state
   the choice explicitly rather than defaulting silently.
3. **Sessions are httpOnly, secure, sameSite cookies**, set server-side (in the action
   or via `hooks.server.ts`) — never store a session token in `localStorage` or a
   client-readable cookie. See `docs/security/FRONTEND_SECURITY_STANDARD.md` for the
   full header/cookie baseline already applied in `hooks.server.ts`.
4. **Redirect after success with `redirect()`** from `@sveltejs/kit`, to a path built
   via `resolve()` — never an open redirect driven by an unvalidated query parameter
   (a `?redirectTo=` must be checked against an allowlist of internal paths before use).
5. **Rate limiting / brute-force protection** is a backend concern this template
   doesn't implement out of the box — if no backend rate limiting exists yet, flag it
   explicitly as a follow-up rather than silently shipping an unprotected login form.
6. **Never log credentials.** The `handleError` hook in `hooks.server.ts` logs
   server-side — make sure no password/token ever reaches that log line or any
   `console.log`.
7. **Write the Playwright spec**: invalid-credentials shows the generic error,
   successful login redirects to the expected route, keyboard-only submission works,
   and (for signup) validation errors render per field.

## Files

- `src/routes/(auth)/<page>/+page.svelte`, `+page.server.ts`
- `tests/e2e/<page>.spec.ts`

## Forbidden

- Storing a session/auth token in `localStorage`, `sessionStorage`, or a
  non-`httpOnly` cookie.
- An error message that discloses whether an email/username exists.
- An open redirect built from an unvalidated query parameter.
- Logging a password, token, or full credential payload anywhere.

## Definition of done

- [ ] `pnpm typecheck` and `pnpm lint` pass.
- [ ] `pnpm test:e2e` passes: invalid credentials, successful login + redirect,
      keyboard-only submission.
- [ ] Every credential field validated server-side with `zod` before any auth call.
- [ ] Session cookie is `httpOnly`, `secure`, `sameSite` — confirmed by reading the
      `Set-Cookie` response header in a test or manual check, not assumed.
- [ ] Any missing rate-limiting/brute-force protection is called out explicitly, not
      silently absent.
