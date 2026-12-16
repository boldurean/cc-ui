import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuPopup,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';

export function ContextMenu8() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-muted-foreground text-sm">
        <span className="font-medium text-foreground">Rack plan.pdf</span>
        Right-click or press and hold here
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuCheckboxItem defaultChecked variant="switch">
          Keep offline
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem variant="switch">Lock for others</ContextMenuCheckboxItem>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
