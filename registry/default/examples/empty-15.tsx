'use client';

import { XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

const items = [
  { name: 'Patch cable, 3 m', site: 'Dublin', supplier: 'Northlink', left: 2 },
  { name: 'Label tape, 12 mm', site: 'Dublin', supplier: 'Northlink', left: 3 },
  { name: 'Fiber cable, 5 m', site: 'Dublin', supplier: 'Northlink', left: 4 },
  { name: 'Rack shelf, 1U', site: 'Dublin', supplier: 'Hartmann', left: 18 },
  { name: 'Power strip, 8 sockets', site: 'Dublin', supplier: 'Hartmann', left: 12 },
  { name: 'Cable tray, 2 m', site: 'Dublin', supplier: 'Hartmann', left: 30 },
  { name: 'Rack screws, M6', site: 'Cork', supplier: 'Hartmann', left: 1 },
  { name: 'Cage nuts', site: 'Cork', supplier: 'Hartmann', left: 2 },
  { name: 'Network socket', site: 'Cork', supplier: 'Hartmann', left: 4 },
];

type Item = (typeof items)[number];

const filters = {
  dublin: { name: 'Dublin', fits: ({ site }: Item) => site === 'Dublin' },
  hartmann: { name: 'Hartmann', fits: ({ supplier }: Item) => supplier === 'Hartmann' },
  low: { name: 'Low stock', fits: ({ left }: Item) => left < 5 },
};

type Filter = keyof typeof filters;

const allFilters: Filter[] = ['dublin', 'hartmann', 'low'];
const total = 1284;

// Stands in for the count your server sends with the first items.
const counts: Record<string, number> = {
  'dublin hartmann low': 0,
  'dublin hartmann': 14,
  'dublin low': 6,
  'hartmann low': 3,
  dublin: 412,
  hartmann: 96,
  low: 38,
};

const dotRows = [
  { y: 6, places: [10, 24, 38, 52, 66, 80, 94] },
  { y: 30, places: [31, 45, 59, 73] },
  { y: 54, places: [52] },
];

const Sieve = () => (
  <svg aria-hidden="true" className="h-21 w-26" fill="none" viewBox="0 0 104 84">
    <path
      className="stroke-foreground/12"
      d="M4 18H100M20 42H84M36 66H68"
      strokeLinecap="round"
      strokeWidth="4"
    />
    {dotRows.map(({ y, places }) => (
      <g className="fill-foreground/32" key={y}>
        {places.map((x) => (
          <circle cx={x} cy={y} key={x} r="4" />
        ))}
      </g>
    ))}
    <circle className="stroke-foreground/32" cx="52" cy="78" r="3.5" strokeWidth="1.5" />
  </svg>
);

const NoItems = () => (
  <Empty className="gap-4 p-4 pt-10 md:p-4 md:pt-10">
    <EmptyMedia className="mb-0">
      <Sieve />
    </EmptyMedia>
    <EmptyHeader>
      <EmptyTitle className="font-semibold text-base">No item fits all three filters</EmptyTitle>
      <EmptyDescription className="max-w-52">
        Take one away to see more. Without Hartmann there are {counts['dublin low']}.
      </EmptyDescription>
    </EmptyHeader>
  </Empty>
);

const FirstItems = ({ shown, more }: { shown: Item[]; more: number }) => (
  <ul className="flex flex-1 flex-col pb-4">
    {shown.map(({ name, site, supplier, left }) => (
      <li className="flex items-center gap-3 border-b px-4 py-3" key={name}>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">
            {site}, {supplier}
          </p>
        </div>
        <p className="text-muted-foreground text-sm tabular-nums">{left} left</p>
      </li>
    ))}
    {more > 0 && (
      <li className="px-4 py-3 text-muted-foreground text-sm">
        and {more.toLocaleString('en')} more
      </li>
    )}
  </ul>
);

export function Empty15() {
  const [active, setActive] = useState(allFilters);
  const count = counts[active.join(' ')] ?? total;
  const shown = items.filter((item) => active.every((id) => filters[id].fits(item))).slice(0, 3);

  return (
    <div className="flex w-full max-w-82 flex-col rounded-2xl border bg-background shadow-xs/5">
      <div className="flex min-h-76 flex-col">
        {count === 0 ? <NoItems /> : <FirstItems more={count - shown.length} shown={shown} />}
        {active.length > 0 && (
          <ul aria-label="Filters" className="flex flex-wrap justify-center gap-1.5 px-4 pb-10">
            {active.map((id) => (
              <li key={id}>
                <Button
                  onClick={() => setActive(active.filter((other) => other !== id))}
                  size="sm"
                  variant="secondary"
                >
                  <span className="sr-only">Remove</span>
                  {filters[id].name}
                  <XIcon aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex h-12 items-center justify-between gap-4 border-t ps-4 pe-2">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {count.toLocaleString('en')} of {total.toLocaleString('en')} items
        </p>
        <Button onClick={() => setActive(active.length > 0 ? [] : allFilters)} variant="ghost">
          {active.length > 0 ? 'Clear all' : 'Put back'}
        </Button>
      </div>
    </div>
  );
}
