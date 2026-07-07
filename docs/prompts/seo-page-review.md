# Prompt: SEO page review

Copy the block below to audit a public route's metadata against the SEO standard.

---

You are reviewing a public page's SEO metadata in this repo. Read
`docs/marketing/SEO_STANDARD.md` and `src/lib/components/Seo.svelte`'s props
(`title`, `description`, `canonical`, `image`, `type`, `siteName`, `noindex`) before
starting.

## Target

- **Route(s):** `<a specific page | every page under (marketing)>`

## Steps

1. **`<Seo>` is present** on every public, indexable route. If it's missing, that's the
   headline finding — no title/description meta means the page ships with whatever the
   browser/framework default is, which is not acceptable for anything meant to be
   found.
2. **`title`** is real, unique per page, and roughly under 60 characters (longer gets
   truncated in search results) — not a generic placeholder repeated across pages.
3. **`description`** is a real, compelling summary around 150–160 characters — not
   copy-pasted boilerplate, not empty.
4. **`canonical`** — confirm the default (`page.url.origin + page.url.pathname`) is
   correct for this route, or that an explicit override is justified (e.g. a page
   reachable via multiple query-string variants that should all canonicalize to one
   URL).
5. **Open Graph / Twitter tags** — `image` set for any page likely to be shared
   (marketing pages, blog posts); `type` correct (`article` for blog/content, default
   `website` otherwise).
6. **`noindex`** is used deliberately, never accidentally — flag any page that sets it
   without an obvious reason (staging content that shouldn't be, versus intentionally
   private/thin pages where it's correct).
7. **Heading hierarchy matches page intent** — the `<h1>` should read as a good title
   for the page independent of the `<Seo title>`, since search snippets and social
   shares often surface the visible heading, not just the meta title.

## Output

A per-route table:

```
Route          | Seo present | Title OK | Description OK | Canonical | OG/Twitter | noindex correct
/pricing        | yes          | yes       | yes              | default    | image set   | n/a
/staging-demo   | yes          | yes       | yes              | default    | missing     | should be true, is false
```

## Definition of done

- [ ] Every public route checked, not sampled.
- [ ] Any missing/incorrect `<Seo>` usage fixed in the same change.
- [ ] A Playwright assertion added where one didn't exist, checking the rendered
      `<title>` (`await expect(page).toHaveTitle(...)`) or a key meta tag for pages
      where the title is a critical, user-facing detail (e.g. the pricing page).
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm test:e2e` pass after any fix.
