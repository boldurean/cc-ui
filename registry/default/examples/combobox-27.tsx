'use client';

import { CornerDownLeftIcon, SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxStatus,
  useComboboxFilteredItems,
} from '@/registry/default/ui/combobox';
import { Kbd } from '@/registry/default/ui/kbd';

const tones = { late: 'error', open: 'secondary', done: 'success' } as const;

type Order = {
  id: string;
  supplier: string;
  goods: string;
  price: number;
  state: string;
  tone: keyof typeof tones;
};

// What is still on its way comes first.
const orders: Order[] = [
  {
    id: 'PO-48207',
    supplier: 'Northlink',
    goods: '1 core switch, 48 ports',
    price: 2900,
    state: '4 days late',
    tone: 'late',
  },
  {
    id: 'PO-48213',
    supplier: 'Hartmann',
    goods: '2 rack servers, 1U',
    price: 6840,
    state: 'Comes today',
    tone: 'open',
  },
  {
    id: 'PO-48226',
    supplier: 'Hartmann',
    goods: '4 racks, 42U',
    price: 5000,
    state: 'Due 22 Dec',
    tone: 'open',
  },
  {
    id: 'PO-48158',
    supplier: 'Hartmann',
    goods: '24 power cable sets',
    price: 300,
    state: 'Arrived',
    tone: 'done',
  },
  {
    id: 'PO-48131',
    supplier: 'Northlink',
    goods: '4 SSDs, 960 GB',
    price: 200,
    state: 'Arrived',
    tone: 'done',
  },
  {
    id: 'PO-48104',
    supplier: 'Hartmann',
    goods: '65 fiber cables, 3 m',
    price: 390,
    state: 'Arrived',
    tone: 'done',
  },
  {
    id: 'PO-47992',
    supplier: 'Northlink',
    goods: '12 docking stations',
    price: 1140,
    state: 'Arrived',
    tone: 'done',
  },
];

const nameOf = ({ id, supplier }: Order) => `${id}, ${supplier}`;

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

const OrderLine = ({ order, query = '' }: { order: Order; query?: string }) => (
  <span className="flex items-center gap-3 @max-sm:flex-col @max-sm:items-start @max-sm:gap-1">
    <span className="min-w-0 flex-1">
      <span className="block text-sm leading-5">
        <Match query={query} text={nameOf(order)} />
      </span>
      <span className="block text-muted-foreground text-xs leading-4">
        {order.goods}, €{order.price.toLocaleString('en')}
      </span>
    </span>
    <Badge variant={tones[order.tone]}>{order.state}</Badge>
  </span>
);

const OrdersFound = () => {
  const { length } = useComboboxFilteredItems<Order>();

  return (
    <div className="flex items-center justify-between">
      <ComboboxStatus>
        {length > 0 && `${length} ${length === 1 ? 'order' : 'orders'} found`}
      </ComboboxStatus>
      {length > 0 && (
        <span
          aria-hidden="true"
          className="flex items-center gap-1.5 pe-3 text-muted-foreground text-xs pointer-coarse:hidden"
        >
          <Kbd>
            <CornerDownLeftIcon />
          </Kbd>
          Open
        </span>
      )}
    </div>
  );
};

type SearchProps = { order: Order | null; onOpen: (order: Order | null) => void };

const OrderSearch = ({ order, onOpen }: SearchProps) => {
  const [text, setText] = useState('');
  // The number of the open order stands in the field. It is not a search.
  const query = text === order?.id ? '' : text.trim();

  return (
    <Combobox
      autoHighlight
      filter={(item: Order, search) => nameOf(item).toLowerCase().includes(search.toLowerCase())}
      itemToStringLabel={({ id }: Order) => id}
      items={orders}
      onInputValueChange={setText}
      onValueChange={onOpen}
      value={order}
    >
      <ComboboxInput
        aria-label="Find an order"
        clearProps={{ 'aria-label': 'Close the order' }}
        placeholder="e.g. PO-48213"
        showClear
        showTrigger={false}
        size="lg"
        startAddon={<SearchIcon />}
      />
      <ComboboxPopup>
        <ComboboxEmpty>No orders match</ComboboxEmpty>
        <ComboboxList>
          {(item: Order) => (
            <ComboboxItem className="py-1.5" key={item.id} value={item}>
              <OrderLine order={item} query={query} />
            </ComboboxItem>
          )}
        </ComboboxList>
        <OrdersFound />
      </ComboboxPopup>
    </Combobox>
  );
};

export function Combobox27() {
  const [order, setOrder] = useState<Order | null>(null);

  return (
    <div className="@container flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-3">
        <OrderSearch onOpen={setOrder} order={order} />
        <Avatar aria-hidden="true">
          <AvatarFallback className="bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
            VB
          </AvatarFallback>
        </Avatar>
        <span className="sr-only">Signed in as Vasilii Boldurean</span>
      </div>
      <div
        aria-live="polite"
        className="flex min-h-17 @max-sm:min-h-23 items-center rounded-xl border px-4 py-3"
      >
        {order === null ? (
          <p className="text-muted-foreground text-sm">The order you find opens here</p>
        ) : (
          <div className="flex-1">
            <OrderLine order={order} />
          </div>
        )}
      </div>
    </div>
  );
}
