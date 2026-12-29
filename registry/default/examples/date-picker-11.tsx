'use client';

import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const today = new Date(2026, 11, 15);
const closed = [{ dayOfWeek: [0, 6] }, new Date(2026, 11, 25), new Date(2027, 0, 1)];

const december = (day: number) => new Date(2026, 11, day);

const firstOrders = [
  { id: 'PO-48213', what: '2 rack servers, 1U', due: december(18), total: 6840 },
  { id: 'PO-48226', what: '4 racks, 42U', due: december(22), total: 5000 },
  { id: 'PO-48207', what: '1 core switch, 48 ports', due: december(23), total: 2900 },
  { id: 'PO-48221', what: '10 SSDs, 960 GB', due: december(28), total: 500 },
  { id: 'PO-48224', what: '12 docking stations', due: december(29), total: 1140 },
  { id: 'PO-48230', what: '1 firewall', due: december(30), total: 1850 },
];

type Order = (typeof firstOrders)[number];
type OrderProps = { order: Order; onMove: (due: Date) => void };

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

const DuePicker = ({ order: { id, due }, onMove }: OrderProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onMove(next);
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        aria-labelledby={`${id}-what due-column ${id}-due`}
        id={`${id}-due`}
        render={<Button className="-ms-2.5 font-normal" size="sm" variant="ghost" />}
      >
        <CalendarIcon aria-hidden="true" className="@max-sm:hidden" />
        {dayFormat.format(due)}
      </PopoverTrigger>
      <PopoverPopup align="start" className="w-64">
        <Calendar
          autoFocus
          className="w-full [--cell-size:--spacing(8)]"
          classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
          defaultMonth={due}
          disabled={[{ before: today }, ...closed]}
          mode="single"
          onSelect={pick}
          required
          selected={due}
          startMonth={today}
          today={today}
          weekStartsOn={1}
        />
      </PopoverPopup>
    </Popover>
  );
};

const OrderRow = ({ order, onMove }: OrderProps) => (
  <TableRow className="has-data-popup-open:bg-[color-mix(in_srgb,var(--background),var(--primary)_4%)]">
    <TableCell className="text-muted-foreground @max-md:hidden">{order.id}</TableCell>
    <TableCell className="w-full whitespace-normal py-2 leading-5 @max-md:ps-4">
      <p className="font-medium" id={`${order.id}-what`}>
        {order.what}
      </p>
      <p className="hidden text-muted-foreground text-xs leading-4 @max-md:block">{order.id}</p>
    </TableCell>
    <TableCell className="py-2">
      <DuePicker onMove={onMove} order={order} />
    </TableCell>
    <TableCell className="text-right @max-xs:hidden">€{order.total.toLocaleString('en')}</TableCell>
  </TableRow>
);

export function DatePicker11() {
  const [orders, setOrders] = useState(firstOrders);
  const move = (id: string, due: Date) =>
    setOrders(orders.map((order) => (order.id === id ? { ...order, due } : order)));

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Open orders</FrameTitle>
        <p className="text-muted-foreground text-sm">{orders.length} orders</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Open orders">
          <TableHeader>
            <TableRow>
              <TableHead className="@max-md:hidden">Order</TableHead>
              <TableHead className="@max-md:ps-4">What</TableHead>
              <TableHead id="due-column">Due</TableHead>
              <TableHead className="text-right @max-xs:hidden">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <OrderRow key={order.id} onMove={(due) => move(order.id, due)} order={order} />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
