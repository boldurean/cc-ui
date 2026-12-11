import { Button } from '@/registry/default/ui/button';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

export const OrderActions = () => (
  <Menu>
    <MenuTrigger render={<Button variant="outline" />}>Actions</MenuTrigger>
    <MenuPopup align="start">
      <MenuItem>Edit order</MenuItem>
      <MenuItem>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem variant="destructive">Cancel order…</MenuItem>
    </MenuPopup>
  </Menu>
);
