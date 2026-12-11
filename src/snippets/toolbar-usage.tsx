import { Button } from '@/registry/default/ui/button';
import { Toggle } from '@/registry/default/ui/toggle';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from '@/registry/default/ui/toolbar';

export const NoteToolbar = () => (
  <Toolbar aria-label="Note formatting">
    <ToolbarGroup>
      <ToolbarButton render={<Toggle />}>Bold</ToolbarButton>
      <ToolbarButton render={<Toggle />}>Underline</ToolbarButton>
    </ToolbarGroup>
    <ToolbarSeparator />
    <ToolbarButton render={<Button />}>Save note</ToolbarButton>
  </Toolbar>
);
