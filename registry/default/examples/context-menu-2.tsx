import {
  ContextMenu,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';

export function ContextMenu2() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-muted-foreground text-sm">
        <span className="font-medium text-foreground">PO-48213</span>
        Right-click or press and hold here
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuLinkItem href="#order">Open order</ContextMenuLinkItem>
        <ContextMenuLinkItem href="#invoice">Open invoice</ContextMenuLinkItem>
        <ContextMenuLinkItem href="#supplier">Open supplier</ContextMenuLinkItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
