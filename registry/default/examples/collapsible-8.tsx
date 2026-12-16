'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const hartmann = { supplier: 'Hartmann', sites: ['Dublin'] };
const northlink = { supplier: 'Northlink', sites: ['Dublin'] };
const both = ['Dublin', 'Cork'];

const parts = [
  { ...hartmann, id: 'RA-420', name: 'Rack, 42U', kind: 'Racks', price: 1250, sites: both },
  { ...hartmann, id: 'SR-110', name: 'Rack server, 1U', kind: 'Servers', price: 3420, sites: both },
  { ...hartmann, id: 'SR-220', name: 'Rack server, 2U', kind: 'Servers', price: 5800 },
  { ...hartmann, id: 'SR-440', name: 'GPU server, 4U', kind: 'Servers', price: 38000 },
  { ...hartmann, id: 'PC-204', name: 'Patch cable, 3 m', kind: 'Cables', price: 4, sites: both },
  { ...hartmann, id: 'FC-210', name: 'Fiber cable, 3 m', kind: 'Cables', price: 6 },
  { ...hartmann, id: 'RK-220', name: 'Rail kit, 2U', kind: 'Rails and nuts', price: 5 },
  { ...hartmann, id: 'PC-201', name: 'Patch cable, 1 m', kind: 'Cables', price: 3 },
  { ...hartmann, id: 'PW-112', name: 'Power cable set', kind: 'Cables', price: 12.5, sites: both },
  { ...hartmann, id: 'RK-440', name: 'Rail kit, 4U', kind: 'Rails and nuts', price: 24 },
  {
    ...hartmann,
    id: 'CN-018',
    name: 'Cage nuts, 100',
    kind: 'Rails and nuts',
    price: 9,
    sites: both,
  },
  { ...hartmann, id: 'RS-006', name: 'Rack screws, M6', kind: 'Rails and nuts', price: 7 },
  { ...northlink, id: 'RA-240', name: 'Rack, 24U', kind: 'Racks', price: 820 },
  { ...northlink, id: 'ST-220', name: 'Storage server, 2U', kind: 'Servers', price: 4650 },
  { ...northlink, id: 'FC-205', name: 'Fiber cable, 5 m', kind: 'Cables', price: 8, sites: both },
  { ...northlink, id: 'FC-211', name: 'Fiber cable, 10 m', kind: 'Cables', price: 12 },
  { ...northlink, id: 'NC-020', name: 'Network cable, 2 m', kind: 'Cables', price: 3.5 },
  { ...northlink, id: 'RK-330', name: 'Rail kit, 3U', kind: 'Rails and nuts', price: 15 },
  { ...northlink, id: 'CN-009', name: 'Cage nuts, 50', kind: 'Rails and nuts', price: 5 },
];

const bands = [
  { name: 'Under €100', below: 100 },
  { name: '€100 to €5,000', below: 5000 },
  { name: 'Over €5,000', below: Number.POSITIVE_INFINITY },
];

type Part = (typeof parts)[number];

const bandOf = (price: number) => bands.find(({ below }) => price < below)?.name ?? '';

// What a part offers to each group of filters.
const filters = {
  supplier: {
    name: 'Supplier',
    options: ['Hartmann', 'Northlink'],
    read: ({ supplier }: Part) => [supplier],
  },
  kind: {
    name: 'Kind',
    options: ['Racks', 'Servers', 'Cables', 'Rails and nuts'],
    read: ({ kind }: Part) => [kind],
  },
  site: { name: 'Site', options: both, read: ({ sites }: Part) => sites },
  price: {
    name: 'Price',
    options: bands.map(({ name }) => name),
    read: ({ price }: Part) => [bandOf(price)],
  },
};

type FilterId = keyof typeof filters;
type Picks = Record<FilterId, string[]>;

const filterIds = ['supplier', 'kind', 'site', 'price'] as const;
const noPicks: Picks = { supplier: [], kind: [], site: [], price: [] };
const firstPicks: Picks = { ...noPicks, supplier: ['Hartmann'], site: ['Dublin'] };

const fits = (part: Part, picks: Picks) =>
  filterIds.every(
    (id) =>
      picks[id].length === 0 || filters[id].read(part).some((option) => picks[id].includes(option))
  );

// How many parts an option would show, with the picks of the other groups kept.
const countWith = (picks: Picks, id: FilterId, option: string) =>
  parts.filter((part) => fits(part, { ...picks, [id]: [option] })).length;

const sayPicks = (picked: string[]) =>
  picked.length > 1 ? `${picked.length} picked` : (picked.at(0) ?? 'Any');

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

type GroupProps = { id: FilterId; picks: Picks; onPick: (picked: string[]) => void };

const FilterGroup = ({ id, picks, onPick }: GroupProps) => (
  <Collapsible defaultOpen={id === 'supplier' || id === 'kind'}>
    <CollapsibleTrigger className="group flex h-10 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-start text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset pointer-coarse:h-11">
      <span className="flex-1 font-medium">{filters[id].name}</span>
      <span className="text-muted-foreground group-data-panel-open:hidden">
        {sayPicks(picks[id])}
      </span>
      <ChevronDownIcon
        aria-hidden="true"
        className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
      />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <CheckboxGroup
        aria-label={filters[id].name}
        className="items-stretch gap-0 px-3 pb-1"
        onValueChange={onPick}
        value={picks[id]}
      >
        {filters[id].options.map((option) => (
          <Label className="min-h-8 gap-2.5 font-normal pointer-coarse:min-h-11" key={option}>
            <Checkbox value={option} />
            <span className="flex-1">{option}</span>
            <span className="text-muted-foreground tabular-nums">
              {countWith(picks, id, option)}
              <span className="sr-only"> parts</span>
            </span>
          </Label>
        ))}
      </CheckboxGroup>
    </CollapsiblePanel>
  </Collapsible>
);

const PartList = ({ found }: { found: Part[] }) => {
  if (found.length === 0)
    return (
      <p className="flex h-full items-center justify-center px-4 text-center text-muted-foreground text-sm">
        No part fits these filters
      </p>
    );

  return (
    <ScrollArea className="rounded-xl" scrollFade>
      <ul className="text-sm">
        {found.map(({ id, name, price }) => (
          <li
            className="flex min-h-13.5 items-center justify-between gap-4 border-t px-4 py-2 first:border-t-0"
            key={id}
          >
            <div>
              <p className="font-medium leading-5">{name}</p>
              <p className="text-muted-foreground text-xs leading-4">{id}</p>
            </div>
            <p className="tabular-nums">{euros(price)}</p>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
};

type ColumnProps = { picks: Picks; onChange: (picks: Picks) => void };

const FilterColumn = ({ picks, onChange }: ColumnProps) => (
  <div className="w-52 shrink-0 pb-2 @max-lg:w-full">
    <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-3 pe-1.5">
      <FrameTitle>Filters</FrameTitle>
      <Button
        aria-label="Clear filters"
        disabled={filterIds.every((id) => picks[id].length === 0)}
        focusableWhenDisabled
        onClick={() => onChange(noPicks)}
        size="sm"
        variant="ghost"
      >
        Clear
      </Button>
    </FrameHeader>
    <div className="flex flex-col gap-2">
      {filterIds.map((id) => (
        <FilterGroup
          id={id}
          key={id}
          onPick={(picked) => onChange({ ...picks, [id]: picked })}
          picks={picks}
        />
      ))}
    </div>
  </div>
);

export function Collapsible8() {
  const [picks, setPicks] = useState(firstPicks);
  const found = parts.filter((part) => fits(part, picks));

  return (
    <Frame className="@container w-full max-w-2xl">
      <div className="flex @max-lg:flex-col">
        <FilterColumn onChange={setPicks} picks={picks} />
        <div className="flex min-w-0 flex-1 flex-col">
          <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
            <FrameTitle>Stock</FrameTitle>
            <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
              {found.length} of {parts.length} parts
            </p>
          </FrameHeader>
          {/* The list takes the height of the filters, so both grow and shrink as one. */}
          <FramePanel className="min-h-75 flex-1 p-0">
            <div className="absolute inset-0">
              <PartList found={found} />
            </div>
          </FramePanel>
        </div>
      </div>
    </Frame>
  );
}
