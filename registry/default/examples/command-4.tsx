'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';

type Order = { id: string; parts: string; state: string; late?: boolean };

const newOrders: Order[] = [
  { id: 'PO-48213', parts: '240 patch cables', state: 'On its way' },
  { id: 'PO-48211', parts: '60 SSDs, 960 GB', state: '2 days late', late: true },
  { id: 'PO-48207', parts: '80 rail kits, 1U', state: 'Packed' },
  { id: 'PO-48205', parts: '24 power cable sets', state: 'Arrived' },
  { id: 'PO-48202', parts: '40 fiber cables', state: 'Arrived' },
  { id: 'PO-48200', parts: '12 SSDs, 960 GB', state: 'Arrived' },
];

const oldParts = ['120 patch cables', '16 rail kits, 2U', '30 fiber cables', '8 docking stations'];

const oldOrders: Order[] = Array.from({ length: 208 }, (_, index) => ({
  id: `PO-${48199 - index}`,
  parts: oldParts.at(index % oldParts.length) ?? '',
  state: 'Arrived',
}));

const orders = [...newOrders, ...oldOrders];

const findOrders = (query: string) =>
  orders.filter(({ id, parts }) =>
    `${id} ${parts}`.toLowerCase().includes(query.trim().toLowerCase())
  );

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-inherit">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

type OrderRowProps = { order: Order; query: string; onPick: (id: string) => void };

const OrderRow = ({ order, query, onPick }: OrderRowProps) => (
  <CommandItem className="gap-3 @max-sm:h-13" onClick={() => onPick(order.id)} value={order.id}>
    <span className="flex min-w-0 flex-1 items-center gap-x-3 @max-sm:flex-col @max-sm:items-start">
      <span className="w-20 shrink-0 tabular-nums">
        <Match query={query} text={order.id} />
      </span>
      <span className="max-w-full truncate text-muted-foreground @max-sm:text-xs">
        <Match query={query} text={order.parts} />
      </span>
    </span>
    {order.late ? (
      <Badge variant="error">{order.state}</Badge>
    ) : (
      <span className="text-muted-foreground">{order.state}</span>
    )}
  </CommandItem>
);

const OrderCount = ({ found }: { found: number }) => (
  <output className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-muted-foreground text-xs tabular-nums @max-sm:sr-only">
    {found === orders.length ? `${found} orders` : `${found} of ${orders.length} orders`}
  </output>
);

export function Command4() {
  const [query, setQuery] = useState('482');
  const found = findOrders(query);

  return (
    <div className="@container flex min-h-100.5 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-82.5">
      <Command
        filteredItems={found.slice(0, 6)}
        items={orders}
        onValueChange={setQuery}
        value={query}
      >
        <div className="relative">
          <CommandInput
            aria-label="Find an order"
            autoFocus={false}
            className="@sm:*:data-[slot=autocomplete-input]:pe-32"
            placeholder="Number or part"
          />
          <OrderCount found={found.length} />
        </div>
        <CommandPanel>
          <CommandEmpty>No order with that number</CommandEmpty>
          <CommandList>
            {(order: Order) => (
              <OrderRow key={order.id} onPick={setQuery} order={order} query={query.trim()} />
            )}
          </CommandList>
        </CommandPanel>
      </Command>
    </div>
  );
}
