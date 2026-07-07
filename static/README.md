# `static/`

**Purpose:** files served as-is from the site root, untouched by Vite — no import,
no hashing.

**Allowed here:** `robots.txt`, `sitemap.xml` fallback assets, `.well-known/*` (e.g.
`security.txt` per [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)), `llms.txt`,
favicons/OG images, and any other file that must resolve at a fixed, predictable URL.

**Not allowed here:** anything imported by app code — component-referenced images/fonts
go through Vite's asset pipeline (`import` them, or `$lib/assets/` if this template grows
one) instead, so they get hashed and optimised. Don't put build output here.

**Naming:** exact filename = exact URL path (`static/robots.txt` → `/robots.txt`). Update
placeholder hosts/emails (`example.com`, `security@example.com`) before shipping to
production.

**Example:** `static/.well-known/security.txt` → served at `/.well-known/security.txt`.

Note `sitemap.xml` itself is generated dynamically by
`src/routes/sitemap.xml/+server.ts`, not served from here.
