<!--
  (app) group shell — the authenticated frame wrapping every dashboard/settings
  page. Composes AppShell + Topbar + Sidebar. `data.user` comes from
  +layout.server.ts. Active nav item is derived from the current pathname.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { toggleMode } from 'mode-watcher';
	import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
	import Settings from '@lucide/svelte/icons/settings';
	import Sun from '@lucide/svelte/icons/sun';
	import Moon from '@lucide/svelte/icons/moon';
	import { AppShell, Topbar, Sidebar } from '$lib/components/layout';
	import { Button } from '$lib/components/ui';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: import('svelte').Snippet } = $props();

	const nav = [
		{ href: resolve('/dashboard'), label: 'Dashboard', icon: LayoutDashboard },
		{ href: resolve('/settings'), label: 'Settings', icon: Settings }
	];
</script>

<AppShell>
	{#snippet topbar()}
		<Topbar>
			{#snippet brand()}
				<a href={resolve('/dashboard')} class="text-base font-semibold">Northwind</a>
			{/snippet}
			{#snippet actions()}
				<Button variant="ghost" size="icon" onclick={toggleMode} aria-label="Toggle theme">
					<Sun class="hidden dark:block" />
					<Moon class="dark:hidden" />
				</Button>
				<span class="hidden text-sm text-muted-foreground sm:inline">{data.user.email}</span>
			{/snippet}
		</Topbar>
	{/snippet}

	{#snippet sidebar()}
		<Sidebar>
			{#each nav as item (item.href)}
				{@const Icon = item.icon}
				<a
					href={item.href}
					data-active={page.url.pathname === item.href}
					class="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground data-[active=true]:bg-accent data-[active=true]:font-medium data-[active=true]:text-accent-foreground"
				>
					<Icon class="size-4" aria-hidden="true" />
					{item.label}
				</a>
			{/each}
		</Sidebar>
	{/snippet}

	{@render children()}
</AppShell>
