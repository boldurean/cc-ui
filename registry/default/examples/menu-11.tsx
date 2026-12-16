'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCreateHandle,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  type MenuPrimitive,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const orderMenu = MenuCreateHandle();

const orders = [
  { id: 'order-4821', name: 'Order 4821', status: 'Shipped' },
  { id: 'order-4822', name: 'Order 4822', status: 'Packing' },
  { id: 'order-4823', name: 'Order 4823', status: 'New' },
];

const findOrder = (id: string | null) => orders.find((order) => order.id === id);

export const Menu11 = () => {
  const [open, setOpen] = useState(false);
  const [triggerId, setTriggerId] = useState<string | null>(null);
  const order = findOrder(triggerId);

  // Keep the last trigger while the menu closes, so its label stays.
  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: MenuPrimitive.Root.ChangeEventDetails
  ) => {
    setOpen(nextOpen);
    setTriggerId((current) => eventDetails.trigger?.id ?? current);
  };

  const openNewest = () => {
    setTriggerId('order-4823');
    setOpen(true);
  };

  return (
    <div className="flex w-72 max-w-full flex-col gap-3">
      <ul className="flex flex-col divide-y rounded-xl border">
        {orders.map(({ id, name, status }) => (
          <li className="flex items-center justify-between gap-2 py-1 ps-3 pe-1" key={id}>
            <span className="text-sm">
              {name} <span className="text-muted-foreground">· {status}</span>
            </span>
            <MenuTrigger
              handle={orderMenu}
              id={id}
              render={<Button aria-label={`Actions for ${name}`} size="icon" variant="ghost" />}
            >
              <EllipsisIcon aria-hidden="true" />
            </MenuTrigger>
          </li>
        ))}
      </ul>
      <Button className="self-center" onClick={openNewest} size="sm" variant="outline">
        Act on the newest order
      </Button>

      <Menu handle={orderMenu} onOpenChange={handleOpenChange} open={open} triggerId={triggerId}>
        <MenuPopup align="end">
          <MenuGroup>
            <MenuGroupLabel>{order?.name}</MenuGroupLabel>
            <MenuItem>Track delivery</MenuItem>
            <MenuItem>Download invoice</MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuItem variant="destructive">Cancel order…</MenuItem>
        </MenuPopup>
      </Menu>
    </div>
  );
};
