'use client';

import { ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const trucks = [
  {
    to: 'Dublin',
    arrives: 'Today, 14:00',
    orders: [
      { id: 'PO-48213', part: 'SSD, 960 GB', pieces: 24 },
      { id: 'PO-48209', part: 'Patch cable, 3 m', pieces: 120 },
      { id: 'PO-48205', part: 'Power cable set', pieces: 8 },
    ],
  },
  {
    to: 'Cork',
    arrives: 'Thu, 9:30',
    orders: [
      { id: 'PO-48207', part: 'Rail kit, 1U', pieces: 80 },
      { id: 'PO-48198', part: 'Fiber cable, 3 m', pieces: 65 },
    ],
  },
  {
    to: 'Bristol',
    arrives: 'Fri, 7:00',
    orders: [{ id: 'PO-48221', part: 'Docking station', pieces: 12 }],
  },
];

type Truck = (typeof trucks)[number];
type TruckRowsProps = { truck: Truck; open: boolean; onToggle: () => void };

const TruckRows = ({ truck: { to, arrives, orders }, open, onToggle }: TruckRowsProps) => (
  <TableBody className="border-b last:border-b-0">
    <TableRow>
      <TableCell className="py-1.5">
        <Button
          aria-expanded={open}
          className="-ms-2"
          icon={
            <ChevronRightIcon
              aria-hidden="true"
              className={`transition-transform ${open ? 'rotate-90' : ''}`}
            />
          }
          onClick={onToggle}
          size="sm"
          variant="ghost"
        >
          <span>
            <span className="@max-sm:sr-only">Truck to </span>
            {to}
          </span>
        </Button>
      </TableCell>
      <TableCell className="@max-md:hidden text-right text-muted-foreground">
        {orders.length} {orders.length === 1 ? 'order' : 'orders'}
      </TableCell>
      <TableCell className="text-right">{arrives}</TableCell>
    </TableRow>
    <TableRow className="border-b-0 hover:bg-transparent!">
      <TableCell className="whitespace-normal p-0!" colSpan={3}>
        <Collapsible open={open}>
          <CollapsiblePanel>
            <ul aria-label={`Truck to ${to}`}>
              {orders.map(({ id, part, pieces }) => (
                <li className="flex gap-3 border-b bg-muted/50 px-4 py-2" key={id}>
                  <span className="w-25 shrink-0 ps-6 text-muted-foreground">{id}</span>
                  <span className="min-w-0 flex-1">{part}</span>
                  <span className="shrink-0">
                    {pieces}
                    <span className="@max-sm:hidden"> pieces</span>
                  </span>
                </li>
              ))}
            </ul>
          </CollapsiblePanel>
        </Collapsible>
      </TableCell>
    </TableRow>
  </TableBody>
);

export function Table13() {
  const [opened, setOpened] = useState(['Dublin']);
  const toggle = (to: string) =>
    setOpened(opened.includes(to) ? opened.filter((name) => name !== to) : [...opened, to]);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Deliveries this week</FrameTitle>
        <p className="text-muted-foreground text-sm">{trucks.length} trucks</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Deliveries this week">
          <TableHeader className="sr-only">
            <TableRow>
              <TableHead>Truck</TableHead>
              <TableHead className="@max-md:hidden">Orders</TableHead>
              <TableHead>Arrives</TableHead>
            </TableRow>
          </TableHeader>
          {trucks.map((truck) => (
            <TruckRows
              key={truck.to}
              onToggle={() => toggle(truck.to)}
              open={opened.includes(truck.to)}
              truck={truck}
            />
          ))}
        </Table>
      </FramePanel>
    </Frame>
  );
}
