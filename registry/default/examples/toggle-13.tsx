'use client';

import { useState } from 'react';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';

// Days of December, so the words about a late order come from one number.
const today = 15;

const orders = [
  { id: 'PO-48212', supplier: 'Northlink', due: 11, total: 285 },
  { id: 'PO-48207', supplier: 'Hartmann', due: 14, total: 1000 },
  { id: 'PO-48213', supplier: 'Hartmann', due: 17, total: 1140 },
  { id: 'PO-48221', supplier: 'Northlink', due: 18, total: 420 },
];

type Order = (typeof orders)[number];

const isLate = ({ due }: Order) => due < today;
const lateOrders = orders.filter(isLate);
const inWords = (days: number) => `${days} ${days === 1 ? 'day' : 'days'} late`;
const sumOf = (list: readonly Order[]) => list.reduce((sum, { total }) => sum + total, 0);

const OrderRow = ({ order }: { order: Order }) => (
  <li className="flex items-center justify-between gap-3 border-t px-4 py-3 first:border-t-0">
    <div>
      <p className="font-medium text-sm leading-5">{order.id}</p>
      <p className="text-muted-foreground text-xs leading-4">{order.supplier}</p>
    </div>
    <div className="text-end">
      <p className="text-sm leading-5 tabular-nums">{order.due} December</p>
      <p
        className={`text-xs leading-4 ${isLate(order) ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
      >
        {isLate(order) ? inWords(today - order.due) : 'On time'}
      </p>
    </div>
  </li>
);

export function Toggle13() {
  const [onlyLate, setOnlyLate] = useState(false);
  const shown = onlyLate ? lateOrders : orders;

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Orders</FrameTitle>
        <Toggle onPressedChange={setOnlyLate} pressed={onlyLate} size="sm" variant="outline">
          Only late
          <span className="tabular-nums">{lateOrders.length}</span>
        </Toggle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {shown.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {shown.length} {onlyLate ? 'late orders' : 'orders'}, €{sumOf(shown).toLocaleString('en')}
        </p>
      </FrameFooter>
    </Frame>
  );
}
