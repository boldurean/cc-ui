import { Button } from '@/registry/default/ui/button';
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

export function Menu5() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Open menu</MenuTrigger>
      <MenuPopup>
        <MenuLinkItem href="/docs">Docs</MenuLinkItem>
        <MenuLinkItem href="/docs/components">Components</MenuLinkItem>
      </MenuPopup>
    </Menu>
  );
}
