import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';

export const OrderCard = () => (
  <ContextMenu>
    <ContextMenuTrigger className="rounded-xl border p-4">Order 4821</ContextMenuTrigger>
    <ContextMenuPopup>
      <ContextMenuItem>Open</ContextMenuItem>
      <ContextMenuItem>Duplicate</ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem variant="destructive">Delete…</ContextMenuItem>
    </ContextMenuPopup>
  </ContextMenu>
);
