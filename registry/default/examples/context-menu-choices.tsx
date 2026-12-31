import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuGroupLabel,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';

export const ContextMenuChoices = () => (
  <ContextMenu>
    <ContextMenuTrigger className="flex h-32 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-muted-foreground text-sm">
      <span className="font-medium text-foreground">Delivery notes</span>
      Right-click or press and hold here
    </ContextMenuTrigger>
    <ContextMenuPopup>
      <ContextMenuCheckboxItem defaultChecked>Show hidden files</ContextMenuCheckboxItem>
      <ContextMenuCheckboxItem>Show file sizes</ContextMenuCheckboxItem>
      <ContextMenuSeparator />
      <ContextMenuRadioGroup defaultValue="date">
        <ContextMenuGroupLabel>Sort by</ContextMenuGroupLabel>
        <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
        <ContextMenuRadioItem value="date">Date</ContextMenuRadioItem>
        <ContextMenuRadioItem value="size">Size</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
      <ContextMenuSeparator />
      <ContextMenuCheckboxItem defaultChecked variant="switch">
        Keep offline
      </ContextMenuCheckboxItem>
    </ContextMenuPopup>
  </ContextMenu>
);
