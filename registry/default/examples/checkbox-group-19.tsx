'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const states = ['On its way', 'Waits for you', 'Late', 'Received'];
const suppliers = ['Hartmann', 'Northlink'];

const goods = [
  { name: 'Rack, 42U', total: 1250 },
  { name: 'Core switch, 48 ports', total: 2900 },
  { name: 'Rail kits, 40', total: 500 },
  { name: 'Rack server, 2U', total: 5800 },
  { name: 'Patch cables, 100', total: 480 },
];

const late = [
  { id: 48198, name: 'Rack, 42U', supplier: 'Hartmann', note: '6 days late', total: 1250 },
  {
    id: 48207,
    name: 'Core switch, 48 ports',
    supplier: 'Northlink',
    note: '4 days late',
    total: 2900,
  },
  { id: 48212, name: 'Rack server, 2U', supplier: 'Hartmann', note: '1 day late', total: 5800 },
].map((order) => ({ ...order, state: 'Late' }));

// The other orders are made from a few kinds, so every count has its orders.
const others = [
  { state: 'Waits for you', count: 6, firstId: 48227, notes: ['Sent today', 'Sent 14 Dec'] },
  {
    state: 'On its way',
    count: 14,
    firstId: 48213,
    notes: ['Arrives 16 Dec', 'Arrives 17 Dec', 'Arrives 18 Dec'],
  },
  {
    state: 'Received',
    count: 120,
    firstId: 48078,
    notes: ['Came 9 Dec', 'Came 10 Dec', 'Came 11 Dec'],
  },
].flatMap(({ state, count, firstId, notes }) =>
  Array.from({ length: count }, (_, place) => ({
    id: firstId + place,
    name: goods.at(place % goods.length)?.name ?? '',
    supplier: place % 3 === 0 ? 'Northlink' : 'Hartmann',
    note: notes.at(place % notes.length) ?? '',
    total: goods.at(place % goods.length)?.total ?? 0,
    state,
  }))
);

const orders = [...late, ...others];

type Filters = { state: string[]; supplier: string[] };
type Field = keyof Filters;

const noFilters: Filters = { state: [], supplier: [] };

// Nothing picked in a list means that the list does not matter.
const find = (filters: Filters) =>
  orders.filter(
    ({ state, supplier }) =>
      (filters.state.length === 0 || filters.state.includes(state)) &&
      (filters.supplier.length === 0 || filters.supplier.includes(supplier))
  );

type FilterListProps = {
  title: string;
  field: Field;
  names: string[];
  filters: Filters;
  onChange: (filters: Filters) => void;
};

// A count says how many orders a tick would show, so its own list is left out.
const FilterList = ({ title, field, names, filters, onChange }: FilterListProps) => {
  const found = find({ ...filters, [field]: [] });

  return (
    <div>
      <p className="font-semibold text-sm leading-5" id={`orders-${field}`}>
        {title}
      </p>
      <CheckboxGroup
        aria-labelledby={`orders-${field}`}
        className="mt-1.5 items-stretch gap-0"
        onValueChange={(picked) => onChange({ ...filters, [field]: picked })}
        value={filters[field]}
      >
        {names.map((name) => (
          <Label className="group h-8 gap-2.5 font-normal" key={name}>
            <Checkbox value={name} />
            {name}
            <span className="ms-auto text-muted-foreground tabular-nums group-has-data-checked:text-foreground">
              {found.filter((order) => order[field] === name).length}
            </span>
          </Label>
        ))}
      </CheckboxGroup>
    </div>
  );
};

const OrderRow = ({ id, name, supplier, note, total }: (typeof orders)[number]) => (
  <li className="flex h-18 items-center justify-between gap-4 border-t px-4 text-sm first:border-t-0">
    <div className="min-w-0">
      <p className="font-medium leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">
        PO-{id}, {supplier}
      </p>
    </div>
    <div className="flex shrink-0 items-center gap-4 text-right tabular-nums @max-sm:flex-col-reverse @max-sm:items-end @max-sm:gap-0">
      <p className="text-muted-foreground @max-sm:text-xs @max-sm:leading-4">{note}</p>
      <p className="w-14 leading-5">€{total.toLocaleString('en')}</p>
    </div>
  </li>
);

type ResultProps = { filters: Filters; onClear: () => void };

const Result = ({ filters, onClear }: ResultProps) => {
  const found = find(filters);
  const sum = found.reduce((all, { total }) => all + total, 0);

  return (
    <Frame className="@container min-w-0 flex-1">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle aria-live="polite" className="tabular-nums">
          {found.length} {found.length === 1 ? 'order' : 'orders'}
        </FrameTitle>
        <Button
          disabled={[...filters.state, ...filters.supplier].length === 0}
          focusableWhenDisabled
          onClick={onClear}
          size="sm"
          variant="ghost"
        >
          Clear
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {/* Three rows high, so the sum stays in place. A new filter starts at the top again. */}
        <ScrollArea
          className="h-54"
          key={[...filters.state, ...filters.supplier].join(', ')}
          scrollFade
        >
          <ul aria-label="Orders">
            {found.map((order) => (
              <OrderRow key={order.id} {...order} />
            ))}
          </ul>
        </ScrollArea>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 px-4 py-3 text-sm leading-5">
        <p className="text-muted-foreground">Together</p>
        <p className="font-medium tabular-nums">€{sum.toLocaleString('en')}</p>
      </FrameFooter>
    </Frame>
  );
};

export function CheckboxGroup19() {
  const [filters, setFilters] = useState<Filters>({ state: ['Late'], supplier: [] });
  const shared = { filters, onChange: setFilters };

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex gap-6 @max-lg:flex-col @max-lg:gap-4">
        <div className="flex w-42 shrink-0 flex-col gap-4 pt-3.5 @max-lg:grid @max-lg:w-full @max-lg:grid-cols-2 @max-lg:gap-6 @max-lg:pt-0 @max-xs:grid-cols-1 @max-xs:gap-3">
          <FilterList field="state" names={states} title="Status" {...shared} />
          <FilterList field="supplier" names={suppliers} title="Supplier" {...shared} />
        </div>
        <Result filters={filters} onClear={() => setFilters(noFilters)} />
      </div>
    </div>
  );
}
