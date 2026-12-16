'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const states = {
  draft: { name: 'Draft', tone: 'secondary' },
  moving: { name: 'On its way', tone: 'info' },
  received: { name: 'Received', tone: 'success' },
} as const;

type Order = {
  id: string;
  supplier: string;
  parts: string;
  state: keyof typeof states;
  total: number;
};

const orders: Order[] = [
  {
    id: 'PO-48213',
    supplier: 'Hartmann',
    parts: '2 rack servers, 2U',
    state: 'moving',
    total: 11600,
  },
  {
    id: 'PO-48207',
    supplier: 'Northlink',
    parts: '1 core switch',
    state: 'received',
    total: 2900,
  },
  { id: 'PO-48226', supplier: 'Hartmann', parts: '4 racks, 42U', state: 'draft', total: 5000 },
  {
    id: 'PO-48198',
    supplier: 'Northlink',
    parts: '24 SSDs, 960 GB',
    state: 'received',
    total: 1200,
  },
  {
    id: 'PO-48190',
    supplier: 'Hartmann',
    parts: '80 rail kits, 1U',
    state: 'received',
    total: 1000,
  },
];

const ordersWith = (query: string) =>
  orders.filter(({ id, supplier, parts }) =>
    `${id} ${supplier} ${parts}`.toLowerCase().includes(query.trim().toLowerCase())
  );

type SearchFieldProps = { query: string; count: number; onSearch: (query: string) => void };

const SearchField = ({ query, count, onSearch }: SearchFieldProps) => {
  const field = useRef<HTMLInputElement>(null);
  const clear = () => {
    onSearch('');
    field.current?.focus();
  };

  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Search orders"
        autoComplete="off"
        enterKeyHint="search"
        onValueChange={onSearch}
        placeholder="Search orders"
        ref={field}
        spellCheck={false}
        type="search"
        value={query}
      />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <span
          aria-live="polite"
          className="whitespace-nowrap text-muted-foreground text-sm tabular-nums"
        >
          {query !== '' && (
            <>
              {count}
              <span className="@max-2xs:sr-only">{count === 1 ? ' result' : ' results'}</span>
            </>
          )}
        </span>
        <Button
          aria-label="Clear search"
          className={query === '' ? 'invisible' : ''}
          onClick={clear}
          size="icon-xs"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </InputGroupAddon>
    </InputGroup>
  );
};

const OrderRow = ({ order }: { order: Order }) => (
  <li className="flex items-center gap-3 border-t px-4 py-2.5">
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{order.id}</p>
      <p className="truncate text-muted-foreground text-xs leading-4">
        {order.supplier}
        <span className="@max-xs:hidden">, {order.parts}</span>
      </p>
    </div>
    <Badge variant={states[order.state].tone}>{states[order.state].name}</Badge>
    <p className="@max-sm:hidden w-16 text-right text-sm tabular-nums">
      €{order.total.toLocaleString('en')}
    </p>
  </li>
);

export function InputGroup23() {
  const [query, setQuery] = useState('PO-482');
  const found = ordersWith(query);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Orders</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="p-3">
          <SearchField count={found.length} onSearch={setQuery} query={query} />
        </div>
        {/* Three rows high at all times, so the frame keeps its size while the list changes. */}
        <ScrollArea className="h-42.75" scrollFade>
          <ul aria-label="Orders">
            {found.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </ul>
          {found.length === 0 && (
            <p className="border-t px-4 py-2.5 text-muted-foreground text-sm leading-9">
              No orders found
            </p>
          )}
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
