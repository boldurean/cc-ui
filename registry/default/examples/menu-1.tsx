import { PauseIcon, PlayIcon, Trash2Icon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@/registry/default/ui/menu';

export function Menu1() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Music</MenuTrigger>
      <MenuPopup>
        <MenuGroup>
          <MenuGroupLabel>Playback</MenuGroupLabel>
          <MenuItem>
            <PlayIcon aria-hidden="true" />
            Play
            <MenuShortcut>⌘P</MenuShortcut>
          </MenuItem>
          <MenuItem disabled>
            <PauseIcon aria-hidden="true" />
            Pause
            <MenuShortcut>⇧⌘P</MenuShortcut>
          </MenuItem>
          <MenuCheckboxItem>Shuffle</MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Library</MenuGroupLabel>
          <MenuCheckboxItem variant="switch">Auto save</MenuCheckboxItem>
          <MenuSub>
            <MenuSubTrigger>Sort by</MenuSubTrigger>
            <MenuSubPopup>
              <MenuRadioGroup defaultValue="artist">
                <MenuRadioItem value="artist">Artist</MenuRadioItem>
                <MenuRadioItem value="album">Album</MenuRadioItem>
                <MenuRadioItem value="title">Title</MenuRadioItem>
              </MenuRadioGroup>
            </MenuSubPopup>
          </MenuSub>
          <MenuSub>
            <MenuSubTrigger>Add to playlist</MenuSubTrigger>
            <MenuSubPopup>
              <MenuItem>Jazz</MenuItem>
              <MenuItem>Rock</MenuItem>
              <MenuItem>Pop</MenuItem>
            </MenuSubPopup>
          </MenuSub>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem variant="destructive">
          <Trash2Icon aria-hidden="true" />
          Delete
          <MenuShortcut>⌘⌫</MenuShortcut>
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}
