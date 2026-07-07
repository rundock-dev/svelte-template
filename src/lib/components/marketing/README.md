# `src/lib/components/marketing/`

**Purpose:** public-page sections — `Hero`, `FeatureGrid`, `PricingSection`,
`FAQSection`, `CTASection`, `LogoCloud`, `TestimonialSection`. Composition-level and
entirely prop/snippet-driven.

**Allowed here:** presentational sections that render whatever data (`features`, `tiers`,
`items`) the caller passes in. CTAs render as real anchors styled with `buttonVariants`,
with the `href` always supplied by the caller — never `import` from `$app/paths` in this
folder (see `PricingSection.svelte`'s and `FeatureGrid.svelte`'s doc comments).

**Not allowed here:** hardcoded internal routes, `fetch`, business logic, or a `level`
prop on heading-bearing sections — `FeatureGrid`'s card title is a fixed `<h3>` and
`PricingSection`'s tier name is a `CardTitle` (defaults to `h3`); callers manage heading
hierarchy with a manual `<h2>` above the section instead (see `docs/marketing/examples/`).

**Naming:** single-file, `PascalCase.svelte` directly in this folder. Export added to
`marketing/index.ts`.

**Example:**

```svelte
<FeatureGrid features={[{ title: 'Fast', description: '...', icon: Zap }]} />
```

Per-page worked examples with correct heading outlines: `docs/marketing/examples/`. SEO
contract: `docs/marketing/SEO_STANDARD.md`.
