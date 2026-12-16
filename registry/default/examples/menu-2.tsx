import { Button } from '@/registry/default/ui/button';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

export function Menu2() {
  return (
    <Menu>
      <MenuTrigger openOnHover render={<Button variant="outline" />}>
        Edit
      </MenuTrigger>
      <MenuPopup>
        <MenuItem>Undo</MenuItem>
        <MenuItem>Redo</MenuItem>
        <MenuItem>Copy</MenuItem>
        <MenuItem>Paste</MenuItem>
      </MenuPopup>
    </Menu>
  );
}
