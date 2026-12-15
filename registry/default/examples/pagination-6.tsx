'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/registry/default/ui/pagination';

const orders = [
  {
    id: 'PO-48213',
    short: '240 patch cables for Dublin',
    facts: { From: 'Hartmann', To: 'Dublin', Arrives: 'Today', 'Ordered by': 'Vasilii Boldurean' },
    part: { name: 'Patch cable, 3 m', id: 'PC-204', pieces: 240, price: 4 },
  },
  {
    id: 'PO-48207',
    short: '80 rail kits for Cork',
    facts: { From: 'Hartmann', To: 'Cork', Arrives: '17 December', 'Ordered by': 'Fergal Coffey' },
    part: { name: 'Rail kit, 1U', id: 'RK-300', pieces: 80, price: 12.5 },
  },
  {
    id: 'PO-48198',
    short: '65 fiber cables for Cork',
    facts: { From: 'Hartmann', To: 'Cork', Arrives: '18 December', 'Ordered by': 'Fergal Coffey' },
    part: { name: 'Fiber cable, 3 m', id: 'FC-210', pieces: 65, price: 6 },
  },
];

type Order = (typeof orders)[number];

const priceOf = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const sumOf = ({ part }: Order) => `€${(part.pieces * part.price).toLocaleString('en')}`;

const Facts = ({ order }: { order: Order }) => (
  <dl className="grid grid-cols-4 gap-x-4 gap-y-3 border-t px-5 py-4 @max-md:grid-cols-2">
    {Object.entries(order.facts).map(([name, value]) => (
      <div key={name}>
        <dt className="text-muted-foreground text-xs leading-4">{name}</dt>
        <dd className="mt-0.5 font-medium text-sm leading-5">{value}</dd>
      </div>
    ))}
  </dl>
);

const Parts = ({ order }: { order: Order }) => (
  <div className="text-sm tabular-nums leading-5">
    <div className="flex items-center justify-between gap-4 border-t px-5 py-3.5">
      <div className="flex-1">
        <p className="font-medium">{order.part.name}</p>
        <p className="text-muted-foreground text-xs leading-4">{order.part.id}</p>
      </div>
      <p className="text-muted-foreground">
        {order.part.pieces} × {priceOf(order.part.price)}
      </p>
      <p className="w-24 text-right @max-md:hidden">{sumOf(order)}</p>
    </div>
    <div className="flex justify-between gap-4 border-t px-5 py-3 font-semibold">
      <p>Total</p>
      <p>{sumOf(order)}</p>
    </div>
  </div>
);

const neighborClassName =
  'h-auto w-full gap-4 whitespace-normal rounded-xl border-border px-4 py-2.5 sm:h-auto';

type NeighborProps = { order?: Order; onOpen: (id: string) => void };

const OrderLink = ({ order, onOpen, next }: NeighborProps & { next: boolean }) => {
  if (!order) return null;

  return (
    <PaginationItem className={next ? 'col-start-2 @max-md:col-start-1' : undefined}>
      <PaginationLink
        className={`${neighborClassName} ${next ? 'justify-end text-end' : 'justify-start'}`}
        href={`#${order.id}`}
        onClick={(event) => {
          event.preventDefault();
          onOpen(order.id);
        }}
        rel={next ? 'next' : 'prev'}
        size="default"
      >
        {!next && <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />}
        <span>
          <span className="sr-only">{next ? 'Next order: ' : 'Previous order: '}</span>
          <span className="block text-sm leading-5">{order.id}</span>
          <span className="block font-normal text-muted-foreground text-xs leading-4">
            {order.short}
          </span>
        </span>
        {next && <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />}
      </PaginationLink>
    </PaginationItem>
  );
};

export function Pagination6() {
  const [openId, setOpenId] = useState('PO-48207');
  const place = orders.findIndex(({ id }) => id === openId);

  return (
    <div className="@container w-full max-w-2xl rounded-2xl border bg-background shadow-xs/5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-5">
        <p className="font-bold font-heading text-2xl leading-8">{openId}</p>
        <Badge variant="info">On its way</Badge>
        <p
          aria-live="polite"
          className="ms-auto text-muted-foreground text-sm tabular-nums @max-md:ms-0 @max-md:w-full"
        >
          {place + 1} of {orders.length} on their way
        </p>
      </div>
      {orders.slice(place, place + 1).map((order) => (
        <div key={order.id}>
          <Facts order={order} />
          <Parts order={order} />
        </div>
      ))}
      <Pagination aria-label="Orders on their way" className="border-t px-5 py-4">
        <PaginationContent className="grid w-full grid-cols-2 gap-3 @max-md:grid-cols-1">
          <OrderLink next={false} onOpen={setOpenId} order={orders.slice(0, place).at(-1)} />
          <OrderLink next onOpen={setOpenId} order={orders.at(place + 1)} />
        </PaginationContent>
      </Pagination>
    </div>
  );
}
