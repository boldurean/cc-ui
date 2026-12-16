import { Button } from '@/registry/default/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';

export const NoteToolbar = () => (
  <Toolbar aria-label="Note formatting">
    <ToggleGroup aria-label="Text style" multiple>
      <ToolbarButton render={<ToggleGroupItem value="bold" />}>Bold</ToolbarButton>
      <ToolbarButton render={<ToggleGroupItem value="underline" />}>Underline</ToolbarButton>
    </ToggleGroup>
    <ToolbarSeparator />
    <ToolbarButton render={<Button />}>Save note</ToolbarButton>
  </Toolbar>
);
