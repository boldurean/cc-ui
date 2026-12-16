import {
  ContextMenu,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';

export function ContextMenu7() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-muted-foreground text-sm">
        <span className="font-medium text-foreground">Swap the disk in A4</span>
        Right-click or press and hold here
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuRadioGroup aria-label="Priority" defaultValue="normal">
          <ContextMenuRadioItem value="low">Low priority</ContextMenuRadioItem>
          <ContextMenuRadioItem value="normal">Normal priority</ContextMenuRadioItem>
          <ContextMenuRadioItem value="high">High priority</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
