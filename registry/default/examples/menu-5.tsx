import { Button } from '@/registry/default/ui/button';
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

export function Menu5() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Go to</MenuTrigger>
      <MenuPopup>
        <MenuLinkItem href="/docs">Introduction</MenuLinkItem>
        <MenuLinkItem href="/docs/components">Components</MenuLinkItem>
        <MenuLinkItem href="/docs/changelog">Change log</MenuLinkItem>
      </MenuPopup>
    </Menu>
  );
}
