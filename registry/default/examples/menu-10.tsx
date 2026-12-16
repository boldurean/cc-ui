'use client';

import { EllipsisIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCreateHandle,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

// The handle links a trigger to a menu that lives elsewhere in the tree.
const orderMenu = MenuCreateHandle();

export const Menu10 = () => (
  <>
    <MenuTrigger
      handle={orderMenu}
      render={<Button aria-label="Order actions" size="icon" variant="outline" />}
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>

    <Menu handle={orderMenu}>
      <MenuPopup align="end">
        <MenuItem>Track delivery</MenuItem>
        <MenuItem>Download invoice</MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">Cancel order…</MenuItem>
      </MenuPopup>
    </Menu>
  </>
);
