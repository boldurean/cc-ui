'use client';

import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const deliveries = [
  {
    number: 48207,
    supplier: 'Northlink',
    what: '1 core switch, 48 ports',
    day: 11,
    late: true,
    cost: 2900,
  },
  {
    number: 48213,
    supplier: 'Hartmann',
    what: '2 rack servers, 1U',
    day: 15,
    late: false,
    cost: 6840,
  },
  { number: 48220, supplier: 'Northlink', what: '8 SSDs, 960 GB', day: 17, late: false, cost: 400 },
  {
    number: 48217,
    supplier: 'Hartmann',
    what: '200 patch cables, 3 m',
    day: 21,
    late: false,
    cost: 800,
  },
  { number: 48226, supplier: 'Hartmann', what: '4 racks, 42U', day: 22, late: false, cost: 5000 },
];

type Delivery = (typeof deliveries)[number];

const byDay = (a: Delivery, b: Delivery) => a.day - b.day;

// Order numbers only grow, so the highest one is the newest.
const sortings = {
  newest: {
    label: 'Newest first',
    compare: (a: Delivery, b: Delivery) => b.number - a.number,
  },
  oldest: {
    label: 'Oldest first',
    compare: (a: Delivery, b: Delivery) => a.number - b.number,
  },
  due: { label: 'Due date', compare: byDay },
  supplier: {
    label: 'Supplier',
    compare: (a: Delivery, b: Delivery) =>
      a.supplier.localeCompare(b.supplier, 'en') || byDay(a, b),
  },
};

type Sorting = keyof typeof sortings;

const sortItems = Object.entries(sortings).map(([value, { label }]) => ({ value, label }));

const SortField = ({ by, onSort }: { by: Sorting; onSort: (by: Sorting) => void }) => (
  <Field className="flex-row items-center">
    <FieldLabel className="whitespace-nowrap font-normal text-muted-foreground @max-sm:sr-only">
      Sort by
    </FieldLabel>
    <Select items={sortItems} onValueChange={(next) => onSort((next ?? by) as Sorting)} value={by}>
      <SelectTrigger className="w-37 min-w-0 @max-xs:w-32" size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false}>
        {sortItems.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const DueDay = ({ day, late }: { day: number; late: boolean }) => (
  <p
    className={`flex size-9 shrink-0 flex-col items-center justify-center rounded-md ${
      late
        ? 'bg-destructive/8 text-destructive-foreground dark:bg-destructive/16'
        : 'bg-muted text-muted-foreground'
    }`}
  >
    <span className="sr-only">{late ? 'Late, was due' : 'Due'}</span>
    <span
      className={`font-semibold text-sm tabular-nums leading-4 ${late ? '' : 'text-foreground'}`}
    >
      {day}
    </span>
    <span className="text-[.6875rem] leading-3">Dec</span>
  </p>
);

const DeliveryRow = ({ number, supplier, what, day, late, cost }: Delivery) => (
  <li className="flex items-center gap-3 border-t px-4 py-2.5 first:border-t-0">
    <DueDay day={day} late={late} />
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">
        PO-{number}, {supplier}
      </p>
      <p className="text-muted-foreground text-xs leading-4">{what}</p>
    </div>
    <p className="text-sm tabular-nums @max-xs:hidden">€{cost.toLocaleString('en')}</p>
  </li>
);

export function Select32() {
  const [by, setBy] = useState<Sorting>('due');
  const sorted = deliveries.toSorted(sortings[by].compare);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 ps-4 pe-2 py-0">
        <FrameTitle className="whitespace-nowrap">{deliveries.length} deliveries</FrameTitle>
        <SortField by={by} onSort={setBy} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {sorted.map((delivery) => (
            <DeliveryRow key={delivery.number} {...delivery} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
