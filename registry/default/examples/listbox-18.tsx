'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const orders = [
  { id: 'PO-48221', goods: 'Docking stations', pieces: 12, site: 'Dublin', amount: 1140 },
  { id: 'PO-48219', goods: 'Keyboards', pieces: 30, site: 'Dublin', amount: 1050 },
  { id: 'PO-48213', goods: 'Patch cables, 3 m', pieces: 240, site: 'Dublin', amount: 960 },
  { id: 'PO-48216', goods: 'Power strips', pieces: 4, site: 'Cork', amount: 180 },
];

type Order = (typeof orders)[number];

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const countOf = (count: number) => `${count} ${count === 1 ? 'order' : 'orders'}`;

const OrderLine = ({ id, goods, pieces, site, amount }: Order) => (
  <span className="flex items-center justify-between gap-3">
    <span className="min-w-0">
      <span className="block">{goods}</span>
      <span className="block text-muted-foreground text-xs">
        {pieces} for {site}, {id}
      </span>
    </span>
    <span className="shrink-0 tabular-nums">{euros(amount)}</span>
  </span>
);

export function Listbox18() {
  const [picked, setPicked] = useState(['PO-48221', 'PO-48213', 'PO-48216']);
  const total = orders
    .filter(({ id }) => picked.includes(id))
    .reduce((sum, { amount }) => sum + amount, 0);

  return (
    <div className="w-full max-w-82">
      <Listbox multiple onValueChange={setPicked} value={picked}>
        <ListboxLabel>Orders that wait for you</ListboxLabel>
        <ListboxList>
          {orders.map((order) => (
            <ListboxItem key={order.id} label={order.goods} value={order.id}>
              <OrderLine {...order} />
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      {/* The sum ends where the amounts in the rows end. */}
      <p
        aria-live="polite"
        className="mt-3 flex items-center justify-between gap-3 pe-5.25 tabular-nums"
      >
        <span className="text-muted-foreground text-xs">
          {picked.length === 0 ? 'No orders picked' : `${countOf(picked.length)} picked`}
        </span>
        <span className="font-bold text-base leading-5">{euros(total)}</span>
      </p>
      <Button className="mt-4 w-full tabular-nums" disabled={picked.length === 0}>
        {picked.length === 0 ? 'Approve orders' : `Approve ${countOf(picked.length)}`}
      </Button>
    </div>
  );
}
