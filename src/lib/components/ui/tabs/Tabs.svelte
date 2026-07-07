<!--
  Tabs — accessible tabbed panels (bits-ui). Compose the parts:
    <Tabs bind:value>
      <TabsList>
        <TabsTrigger value="a">A</TabsTrigger>
        <TabsTrigger value="b">B</TabsTrigger>
      </TabsList>
      <TabsContent value="a">…</TabsContent>
      <TabsContent value="b">…</TabsContent>
    </Tabs>
  bits-ui supplies arrow-key roving focus and ARIA tab semantics — kept intact.
-->
<script lang="ts">
	import { Tabs as TabsPrimitive, type WithoutChild } from 'bits-ui';
	import { cn } from '$lib/utils/cn';

	interface Props extends WithoutChild<TabsPrimitive.RootProps> {
		class?: string;
	}

	let { value = $bindable(), class: className, children, ...rest }: Props = $props();
</script>

<TabsPrimitive.Root bind:value class={cn(className)} {...rest}>
	{@render children?.()}
</TabsPrimitive.Root>
