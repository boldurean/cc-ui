'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const states = {
  waiting: { name: 'Waits for you', tone: 'warning' },
  moving: { name: 'On its way', tone: 'info' },
  received: { name: 'Received', tone: 'success' },
  canceled: { name: 'Canceled', tone: 'secondary' },
} as const;

type State = keyof typeof states;
type Order = { id: string; supplier: string; state: State; total: string };

const firstOrders: Order[] = [
  { id: 'PO-48213', supplier: 'Hartmann', state: 'moving', total: '€1,140' },
  { id: 'PO-48212', supplier: 'Northlink', state: 'waiting', total: '€285' },
  { id: 'PO-48209', supplier: 'Hartmann', state: 'received', total: '€480' },
  { id: 'PO-48205', supplier: 'Northlink', state: 'received', total: '€100' },
];

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy the number' };

const CopyItem = ({ number }: { number: string }) => {
  const { copy, state } = useCopy();
  return (
    <MenuItem closeOnClick={false} onClick={() => copy(number)}>
      <span aria-live="polite">{words[state]}</span>
    </MenuItem>
  );
};

const OrderMenu = ({ order, onMove }: { order: Order; onMove: (state: State) => void }) => (
  <Menu>
    <MenuTrigger
      render={<Button aria-label={`Actions for ${order.id}`} size="icon-sm" variant="ghost" />}
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end">
      <MenuItem disabled={order.state !== 'waiting'} onClick={() => onMove('moving')}>
        Approve
      </MenuItem>
      <MenuItem>Order the same again</MenuItem>
      <CopyItem number={order.id} />
      <MenuSeparator />
      <MenuItem
        disabled={order.state === 'received' || order.state === 'canceled'}
        onClick={() => onMove('canceled')}
        variant="destructive"
      >
        Cancel order
      </MenuItem>
    </MenuPopup>
  </Menu>
);

export function Table12() {
  const [orders, setOrders] = useState(firstOrders);
  const move = (id: string, state: State) =>
    setOrders(orders.map((order) => (order.id === id ? { ...order, state } : order)));

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between ps-4 pe-2 py-0">
        <FrameTitle>Orders</FrameTitle>
        <Button size="sm">New order</Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Orders">
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>State</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="w-px">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell className="text-muted-foreground">{order.supplier}</TableCell>
                <TableCell>
                  <Badge variant={states[order.state].tone}>{states[order.state].name}</Badge>
                </TableCell>
                <TableCell className="text-right font-medium">{order.total}</TableCell>
                <TableCell className="pe-2.5!">
                  <OrderMenu onMove={(state) => move(order.id, state)} order={order} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
