<!--
  Seo — one place for per-page <head> metadata: title, description, canonical,
  Open Graph, and Twitter cards. Drop it at the top of any +page.svelte:

    <Seo title="Pricing — Acme" description="Simple, honest pricing." />

  Rules + full guidance: docs/marketing/SEO_STANDARD.md. `canonical` defaults to
  the current origin + pathname (no query string); override per page when needed.
-->
<script lang="ts" module>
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
</script>

<script lang="ts">
	import { page } from '$app/state';

	let {
		title,
		description,
		canonical,
		image,
		type = 'website',
		siteName,
		noindex = false
	}: SeoProps = $props();

	const url = $derived(canonical ?? `${page.url.origin}${page.url.pathname}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#if noindex}<meta name="robots" content="noindex, nofollow" />{/if}

	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={url} />
	{#if siteName}<meta property="og:site_name" content={siteName} />{/if}
	{#if image}<meta property="og:image" content={image} />{/if}

	<meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	{#if image}<meta name="twitter:image" content={image} />{/if}
</svelte:head>
