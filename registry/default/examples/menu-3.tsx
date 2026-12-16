import { Button } from '@/registry/default/ui/button';
import { Menu, MenuCheckboxItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

export function Menu3() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>View</MenuTrigger>
      <MenuPopup>
        <MenuCheckboxItem defaultChecked>Show sidebar</MenuCheckboxItem>
        <MenuCheckboxItem>Show totals</MenuCheckboxItem>
        <MenuCheckboxItem>Show grid</MenuCheckboxItem>
      </MenuPopup>
    </Menu>
  );
}
