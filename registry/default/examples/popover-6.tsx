'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Popover,
  PopoverCreateHandle,
  PopoverDescription,
  PopoverPopup,
  type PopoverPrimitive,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

const stockPopover = PopoverCreateHandle();

const warehouses = [
  { id: 'stock-north', name: 'North', stock: '42 in stock' },
  { id: 'stock-central', name: 'Central', stock: '7 in stock' },
  { id: 'stock-south', name: 'South', stock: 'Out of stock' },
];

const findWarehouse = (id: string | null) => warehouses.find((warehouse) => warehouse.id === id);

export const Popover6 = () => {
  const [open, setOpen] = useState(false);
  const [triggerId, setTriggerId] = useState<string | null>(null);
  const warehouse = findWarehouse(triggerId);

  // Keep the last trigger while the popover closes, so its text stays during the fade.
  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: PopoverPrimitive.Root.ChangeEventDetails
  ) => {
    setOpen(nextOpen);
    setTriggerId((current) => eventDetails.trigger?.id ?? current);
  };

  const showSouth = () => {
    setTriggerId('stock-south');
    setOpen(true);
  };

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {warehouses.map(({ id, name }) => (
        <PopoverTrigger
          handle={stockPopover}
          id={id}
          key={id}
          render={<Button variant="outline" />}
        >
          {name}
        </PopoverTrigger>
      ))}
      <Button onClick={showSouth} variant="ghost">
        Check the south warehouse
      </Button>

      <Popover
        handle={stockPopover}
        onOpenChange={handleOpenChange}
        open={open}
        triggerId={triggerId}
      >
        <PopoverPopup className="w-56">
          <PopoverTitle className="text-base">{warehouse?.stock}</PopoverTitle>
          <PopoverDescription>
            {warehouse?.name} warehouse, counted this morning.
          </PopoverDescription>
        </PopoverPopup>
      </Popover>
    </div>
  );
};
