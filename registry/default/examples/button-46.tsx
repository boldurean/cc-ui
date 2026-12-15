'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const nextDeliveries = [
  { id: 'PO-48214', goods: '8 laptops', day: 'Today, 14:00' },
  { id: 'PO-48215', goods: '6 screens', day: 'Today, 16:30' },
  { id: 'PO-48216', goods: '4 switches', day: 'Wed, 16 Dec' },
  { id: 'PO-48213', goods: '12 docks', day: 'Thu, 17 Dec' },
  { id: 'PO-48217', goods: '120 patch cables', day: 'Thu, 17 Dec' },
];

const laterDeliveries = [
  { id: 'PO-48218', goods: '2 racks', day: 'Fri, 18 Dec' },
  { id: 'PO-48219', goods: '48 rail kits', day: 'Mon, 21 Dec' },
  { id: 'PO-48220', goods: '18 SSDs', day: 'Tue, 22 Dec' },
  { id: 'PO-48221', goods: '3 servers', day: 'Wed, 23 Dec' },
];

type ListProps = { deliveries: typeof nextDeliveries; label: string };

const DeliveryList = ({ deliveries, label }: ListProps) => (
  <ul aria-label={label}>
    {deliveries.map(({ id, goods, day }) => (
      <li className="flex h-11 items-center gap-3 border-b px-4 text-sm" key={id}>
        <span className="min-w-0 flex-1 truncate font-medium">{goods}</span>
        <span className="@max-sm:hidden text-muted-foreground tabular-nums">{id}</span>
        <span className="w-24 text-right text-muted-foreground tabular-nums">{day}</span>
      </li>
    ))}
  </ul>
);

export function Button46() {
  const [open, setOpen] = useState(false);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Deliveries</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Collapsible onOpenChange={setOpen} open={open}>
          <DeliveryList deliveries={nextDeliveries} label="Next deliveries" />
          <CollapsiblePanel className="motion-reduce:transition-none">
            <DeliveryList deliveries={laterDeliveries} label="Later deliveries" />
          </CollapsiblePanel>
          <div className="p-1">
            <CollapsibleTrigger render={<Button className="w-full" variant="ghost" />}>
              {open ? 'Show less' : `Show ${laterDeliveries.length} more`}
              <ChevronDownIcon
                aria-hidden="true"
                className={`transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
              />
            </CollapsibleTrigger>
          </div>
        </Collapsible>
      </FramePanel>
    </Frame>
  );
}
