import {
  ContextMenu,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';

export function ContextMenu2() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-muted-foreground text-sm">
        Right-click or press and hold here
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuLinkItem href="/docs">Docs</ContextMenuLinkItem>
        <ContextMenuLinkItem href="/docs/components">Components</ContextMenuLinkItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
