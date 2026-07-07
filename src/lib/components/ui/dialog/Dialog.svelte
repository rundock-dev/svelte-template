<!--
  Dialog — accessible modal (bits-ui). Compose the parts:
    <Dialog bind:open>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Optional description.</DialogDescription>
        </DialogHeader>
        …body…
        <DialogFooter>…actions…</DialogFooter>
      </DialogContent>
    </Dialog>
  This root only wires state — bits-ui supplies focus-trap, Escape-to-close,
  scroll-lock and ARIA on the inner parts, all kept intact.
-->
<script lang="ts">
	import { Dialog as DialogPrimitive } from 'bits-ui';

	let { open = $bindable(false), ...rest }: DialogPrimitive.RootProps = $props();
</script>

<DialogPrimitive.Root bind:open {...rest} />
