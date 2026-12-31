import { Building2Icon, CopyIcon, FileTextIcon, PencilIcon, Trash2Icon } from 'lucide-react';
import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';

export const ContextMenuActions = () => (
  <ContextMenu>
    <ContextMenuTrigger className="flex h-32 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-muted-foreground text-sm">
      <span className="font-medium text-foreground">PO-48213</span>
      Right-click or press and hold here
    </ContextMenuTrigger>
    <ContextMenuPopup>
      <ContextMenuGroup>
        <ContextMenuGroupLabel>Order</ContextMenuGroupLabel>
        <ContextMenuItem>
          <PencilIcon aria-hidden="true" />
          Edit
          <ContextMenuShortcut>⌘E</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon aria-hidden="true" />
          Duplicate
          <ContextMenuShortcut>⌘D</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuGroup>
      <ContextMenuSeparator />
      <ContextMenuGroup>
        <ContextMenuGroupLabel>Go to</ContextMenuGroupLabel>
        <ContextMenuLinkItem href="#invoice">
          <FileTextIcon aria-hidden="true" />
          Invoice
        </ContextMenuLinkItem>
        <ContextMenuLinkItem href="#supplier">
          <Building2Icon aria-hidden="true" />
          Supplier
        </ContextMenuLinkItem>
      </ContextMenuGroup>
      <ContextMenuSeparator />
      <ContextMenuItem variant="destructive">
        <Trash2Icon aria-hidden="true" />
        Delete…
        <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
      </ContextMenuItem>
    </ContextMenuPopup>
  </ContextMenu>
);
