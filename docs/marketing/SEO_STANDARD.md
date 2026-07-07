# SEO standard

Every page that should be discoverable (marketing, blog, docs) carries a title, a meta
description, a canonical link, and Open Graph/Twitter tags — via the `Seo` component,
never hand-rolled `<svelte:head>` per page. This doc is the contract; see
[`examples/`](./examples/) for full per-page compositions.

## `Seo` — the one component that owns `<head>` metadata

`src/lib/components/Seo.svelte` is already built. Drop it as the **first** thing inside
any `+page.svelte` that should be indexed:

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo title="Pricing — Acme" description="Simple, honest pricing. No hidden fees, cancel anytime." />
```

Its full prop surface (`SeoProps`, exported from the component):

```ts
export interface SeoProps {
	title: string;
	description: string;
	/** Absolute canonical URL. Defaults to origin + pathname. */
	canonical?: string;
	/** Absolute URL to the share image (og:image / twitter:image). */
	image?: string;
	type?: 'website' | 'article';
	siteName?: string;
	/** Emit noindex,nofollow (staging, thin, or private pages). */
	noindex?: boolean;
}
```

Rules:

- **`title` and `description` are required on every marketing/content page.** No page
  ships without them — an empty `<title>` or missing description is a bug, not a
  placeholder to fill in later.
- `title` follows `Page — Site name` (em dash, not hyphen). Keep it under ~60 characters
  so it doesn't truncate in search results.
- `description` is a single sentence, under ~155 characters, written for a human
  reading a search result — not a keyword list.
- Don't pass `canonical` unless the page's canonical URL is genuinely a **different**
  page (e.g. a `?utm_` tracking variant, a paginated list pointing at page 1, an A/B
  variant). The default (`page.url.origin + page.url.pathname`, no query string) is
  correct for the overwhelming majority of pages.
- Set `noindex` on staging-only, thin, or duplicate pages (thank-you pages, internal
  search results, drafts). Don't rely on `robots.txt` to hide a page you don't want
  indexed — a disallowed page can still be indexed by URL if something links to it;
  `noindex` is the only reliable way to keep a specific page out.
- One `<Seo>` per page. If you need JSON-LD too, add a second `<svelte:head>` block
  below it (Svelte merges multiple `<svelte:head>` blocks in one page) — don't extend
  `Seo` to also own structured data; it's a separate concern (see below).

## Canonical URLs

The canonical link tells search engines which URL is authoritative when the same
content is reachable at multiple URLs (query params, trailing slash, `www` vs apex).
`Seo`'s default (`page.url.origin + page.url.pathname`) is a **self-referencing
canonical** — the correct default for every standalone page. Override it only when the
page you're on is genuinely a duplicate of another URL.

## `robots.txt`

`static/robots.txt` ships permissive by default:

```
# allow crawling everything by default
User-agent: *
Disallow:
```

Do / don't:

- **Do** add a sitemap reference once the sitemap endpoint exists: `Sitemap:
https://example.com/sitemap.xml`.
- **Don't** use `Disallow` to hide pages that must stay unindexed (staging builds,
  duplicate content, thin pages) — use `noindex` on the page instead (see above).
  `Disallow` only stops crawling; it doesn't stop indexing of a URL that's linked from
  elsewhere, and it also stops the crawler from ever seeing a `noindex` tag it would
  otherwise have honoured.
- **Don't** add app-only routes here to "protect" them — `robots.txt` is public and not
  an access control mechanism. Gate private routes server-side (see
  [`FRONTEND_SECURITY_STANDARD.md`](../security/FRONTEND_SECURITY_STANDARD.md#auth-route-protection)),
  and let `noindex` (or the route simply requiring auth) keep them out of search results.

## Sitemap: `src/routes/sitemap.xml/+server.ts`

There's no sitemap yet — add one as a SvelteKit server route (not a static file), so it
prerenders correctly and always reflects real routes:

```ts
// src/routes/sitemap.xml/+server.ts
import type { RequestHandler } from './$types';

// Static marketing routes. For a blog/docs collection, fetch the slug list here
// (from your content source) instead of hardcoding it.
const routes = ['/', '/pricing', '/features', '/compare/acme-vs-widgetco'];

export const prerender = true;

export const GET: RequestHandler = async ({ url }) => {
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((path) => `\t<url><loc>${url.origin}${path}</loc></url>`).join('\n')}
</urlset>`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml' }
	});
};
```

- `prerender = true` bakes it to a static file at build time — no per-request cost, and
  it works under any adapter (including fully static output).
- Use `url.origin` from the request event rather than inventing a `PUBLIC_SITE_URL` env
  var — it's already correct in every environment (local, preview, prod) with zero
  config.
- If you add a blog/docs collection, generate `routes` from that collection's index
  (frontmatter list, CMS query, etc.) instead of a hardcoded array — the whole point of
  a sitemap is that it can't drift from reality.
- List `/sitemap.xml` in `static/robots.txt` once it exists.

## Structured data (JSON-LD)

Add a second `<svelte:head>` block alongside `<Seo>` for any page that maps to a schema.org
type (Organization on the homepage, Product on a pricing page, FAQPage on an FAQ-heavy
page, Article on a blog post):

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: 'Acme',
		url: 'https://example.com',
		logo: 'https://example.com/logo.svg'
	};
</script>

<Seo title="Acme — Ship faster" description="..." />

<svelte:head>
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}<\/script>`}
</svelte:head>
```

The `.replace(/</g, '\\u003c')` matters: it's the same defence-in-depth as any other
`{@html}` use (see
[`FRONTEND_SECURITY_STANDARD.md`](../security/FRONTEND_SECURITY_STANDARD.md#escaping-unsafe-content))
— it stops a stray `<` in a data value from being interpreted as the start of a closing
`</script>` tag and breaking out of the JSON payload. Never interpolate raw user input
into `jsonLd` without validating it first (zod, same as any other external input).

## `llms.txt`

`static/llms.txt` is a plain-Markdown index for LLM crawlers/agents — a sitemap written
for a model instead of a search engine: what the site is, and links to the pages worth
reading. Not yet created; add it once there's real content to index:

```md
# Acme

> Acme is a project management tool for small engineering teams.

## Docs

- [Getting started](https://example.com/docs/getting-started): Install and configure Acme.
- [API reference](https://example.com/docs/api): Full REST API reference.

## Product

- [Pricing](https://example.com/pricing): Plans and pricing tiers.
- [Features](https://example.com/features): Full feature list.
```

Keep it short and current — it's a hand-maintained index, not a full-text dump. Update it
whenever you add or remove a major page.

## `security.txt`

`static/.well-known/security.txt` (RFC 9116) tells security researchers how to report a
vulnerability responsibly. Not yet created; add it before shipping publicly:

```
Contact: mailto:security@example.com
Expires: 2027-01-01T00:00:00.000Z
Preferred-Languages: en
Canonical: https://example.com/.well-known/security.txt
```

- `Expires` is **required** by the spec — set it, and calendar a reminder to renew it
  (a stale/expired file is worse than none; scanners treat it as invalid).
- `Canonical` must be the absolute URL of the file itself.
- This is unrelated to the `Content-Security-Policy` header — see
  [`FRONTEND_SECURITY_STANDARD.md`](../security/FRONTEND_SECURITY_STANDARD.md#content-security-policy).

## Marketing vs. content page guidelines

|                 | Marketing pages (home, pricing, feature, comparison)                                                                                              | Content pages (blog, docs)                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Goal            | Conversion — get to one clear CTA                                                                                                                 | Comprehension — get the reader an answer                                           |
| Layout          | Compose from `$lib/components/marketing` (`Hero`, `FeatureGrid`, `PricingSection`, `FAQSection`, `CTASection`, `TestimonialSection`, `LogoCloud`) | `max-w-prose` reading column, no marketing sections                                |
| Nav             | Minimal — don't compete with the CTA                                                                                                              | Full — breadcrumb, sidebar/TOC, prev/next                                          |
| Structured data | Organization / Product / FAQPage                                                                                                                  | Article / TechArticle                                                              |
| `<Seo type>`    | `website`                                                                                                                                         | `article`                                                                          |
| Freshness       | Update copy, don't add a "last updated" date                                                                                                      | Show a "last updated" / published date — content pages are trusted more when dated |

One CTA per marketing page above the fold (`Hero`'s `actions` snippet or a
`CTASection`), not three competing ones. `FeatureGrid` and `PricingSection` render their
own card-level headings but **not** a section heading — add one yourself (`<h2>` or
`FAQSection`/`CTASection`/`TestimonialSection`'s own `title` prop) so the section has a
name in both the page outline and a screen reader's landmark list.

## Blog/docs readiness

There's no blog or docs collection in this template yet. When you add one:

- Route shape: `src/routes/blog/[slug]/+page.server.ts` loads one post by slug (see the
  pattern in
  [`../quality/TYPESCRIPT_STANDARD.md`](../quality/TYPESCRIPT_STANDARD.md#typed-load-functions));
  `src/routes/blog/+page.server.ts` loads the index/listing.
- Required front-matter per post: `title`, `description`, `slug`, `publishedAt`, and
  optionally `updatedAt`, `image`. These map straight onto `Seo` props and the sitemap.
- Every post needs its own `<Seo type="article">` with a real per-post `description` —
  never reuse the site-wide description.
- Add the post's `Article`/`BlogPosting` JSON-LD (`datePublished`, `dateModified`,
  `author`) alongside `Seo`.
- Add the post to the sitemap's route list (or generate it from the same content
  source — see above) and to `llms.txt` if it's a page worth an agent reading.
- An RSS/Atom feed is a separate `src/routes/rss.xml/+server.ts` `+server.ts` endpoint —
  same shape as the sitemap, different content type (`application/rss+xml`).

## Heading hierarchy + semantic landmarks

SEO crawlers and screen readers read the same outline — get it right once and both
benefit.

- **Exactly one `<h1>` per page.** `Hero` renders it (`title` prop) — don't also put an
  `<h1>` in `PageHeader` (defaults to `level={1}`, but it defaults there because
  `PageHeader` is meant for app/docs pages that don't use `Hero`; never render both on
  the same page).
- **No skipped levels.** `h1` → `h2` → `h3`, never `h1` → `h3`. `FeatureGrid`'s card
  title is a hardcoded `<h3>`, and `PricingSection`'s tier name is a `CardTitle`
  (defaults to `h3`, and `PricingSection` doesn't forward a `level` prop to override
  it) — neither grid exposes a way to change that. That means **you** always add the
  wrapping `<h2>` above the grid (see [`examples/pricing.md`](./examples/pricing.md)) —
  never place either grid directly under the `<h1>` with nothing in between.
- **Landmarks, not `<div>` soup.** `<header>`/`<nav>` (see `Topbar`, `Sidebar`), one
  `<main>` wrapping the routed page content, `<footer>`. The current root
  `+layout.svelte` doesn't wrap `{@render children()}` in `<main>` yet — add
  `<main>{@render children()}</main>` (or wrap it per route group) before shipping a
  real page; a page with no `<main>` landmark fails an automated a11y audit and gives
  crawlers a flatter, less meaningful outline.
- `LogoCloud`'s `title` prop deliberately renders a `<p>`, not a heading — "Trusted by"
  is a label, not a section topic; don't "fix" it into an `<h2>`.
- Full accessibility rules (focus, ARIA, keyboard) are covered by the `wcag-accessibility`
  skill and component-level a11y in `docs/ui/` — this section is only the SEO/a11y
  overlap (document outline, landmarks).
