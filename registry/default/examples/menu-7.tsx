import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@/registry/default/ui/menu';

export function Menu7() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Actions</MenuTrigger>
      <MenuPopup>
        <MenuItem>Duplicate</MenuItem>
        <MenuSub>
          <MenuSubTrigger>Move to</MenuSubTrigger>
          <MenuSubPopup>
            <MenuItem>Dublin</MenuItem>
            <MenuItem>Cork</MenuItem>
            <MenuItem>Leeds</MenuItem>
          </MenuSubPopup>
        </MenuSub>
        <MenuItem>Print label</MenuItem>
      </MenuPopup>
    </Menu>
  );
}
