'use client';

import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Slider } from '@/registry/default/ui/slider';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', group: 'Networks', price: 4 },
  { id: 'FC-205', name: 'Fiber cable, 1 m', group: 'Networks', price: 5 },
  { id: 'RK-220', name: 'Rail kit, 2U', group: 'Racks', price: 5 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', group: 'Networks', price: 6 },
  { id: 'CN-018', name: 'Cage nuts, 100', group: 'Racks', price: 9 },
  { id: 'SH-100', name: 'Shelf, 1U', group: 'Racks', price: 20 },
  { id: 'SD-018', name: 'SSD, 960 GB', group: 'Servers', price: 50 },
  { id: 'PP-024', name: 'Patch panel, 24 ports', group: 'Networks', price: 85 },
  { id: 'LT-140', name: 'Laptop, 14 inch', group: 'Laptops', price: 1140 },
  { id: 'RA-420', name: 'Rack, 42U', group: 'Racks', price: 1250 },
  { id: 'FW-100', name: 'Firewall', group: 'Networks', price: 1850 },
  { id: 'SW-480', name: 'Core switch, 48 ports', group: 'Networks', price: 2900 },
  { id: 'SR-110', name: 'Rack server, 1U', group: 'Servers', price: 3420 },
  { id: 'SR-220', name: 'Rack server, 2U', group: 'Servers', price: 5800 },
  { id: 'GP-440', name: 'GPU server, 4U', group: 'Servers', price: 38_000 },
];
const groups = ['Servers', 'Networks', 'Racks', 'Laptops'];

// Most parts are cheap and one costs €38,000. So each stop takes the same room on the track.
const stops = [0, 10, 100, 1000, 2500, 6000, 40_000];
const lastStop = stops.length - 1;
const highest = 40_000;

const toPrice = (place: number) => {
  const start = stops.at(Math.floor(place)) ?? 0;
  const end = stops.at(Math.ceil(place)) ?? highest;
  return Math.round(start + (end - start) * (place % 1));
};

const toPlace = (price: number) => {
  const next = stops.findIndex((stop) => stop >= price);
  if (next <= 0) return 0;
  const start = stops.at(next - 1) ?? 0;
  const end = stops.at(next) ?? highest;
  return next - (end - price) / (end - start);
};

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

type Range = { from: number; to: number };
type Part = (typeof parts)[number];
type RangeProps = Range & { onChange: (range: Range) => void };

const PriceSlider = ({ from, to, onChange }: RangeProps) => {
  const places = [toPlace(from), toPlace(to)];
  const [first = 0, last = lastStop] = places;

  return (
    <div>
      <Slider
        getAriaLabel={(index) => (index === 0 ? 'Lowest price' : 'Highest price')}
        getAriaValueText={(_, place) => euros(toPrice(place))}
        largeStep={2}
        max={lastStop}
        minStepsBetweenValues={1}
        onValueChange={(value) => {
          const [low = 0, high = lastStop] = [value].flat();
          onChange({ from: toPrice(low), to: toPrice(high) });
        }}
        value={places}
      />
      <div aria-hidden="true" className="mt-1.5 flex justify-between px-3 sm:px-2.5">
        {stops.map((stop, place) => (
          <span className="flex w-0 justify-center" key={stop}>
            <span
              className={`h-1 w-px shrink-0 ${place >= first && place <= last ? 'bg-foreground' : 'bg-foreground/16'}`}
            />
          </span>
        ))}
      </div>
      <p
        aria-hidden="true"
        className="mt-1.5 flex justify-between text-muted-foreground text-xs leading-4"
      >
        <span>{euros(0)}</span>
        <span>{euros(highest)}</span>
      </p>
    </div>
  );
};

type PriceFieldProps = {
  name: string;
  min: number;
  max: number;
  value: number;
  onCommit: (value: number | null) => void;
};

const PriceField = ({ name, onCommit, ...limits }: PriceFieldProps) => {
  const id = useId();

  return (
    <NumberField
      {...limits}
      className="min-w-0 flex-1"
      format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
      id={id}
      locale="en"
      onValueCommitted={onCommit}
      step={100}
    >
      <Label htmlFor={id}>{name}</Label>
      <NumberFieldGroup>
        <NumberFieldInput className="text-start" />
      </NumberFieldGroup>
    </NumberField>
  );
};

const GroupCounts = ({ shown }: { shown: readonly Part[] }) => (
  <dl className="flex flex-col gap-1.5 border-t pt-3.5 text-sm tabular-nums">
    {groups.map((name) => (
      <div className="flex justify-between gap-4" key={name}>
        <dt className="text-muted-foreground">{name}</dt>
        <dd>{shown.filter(({ group }) => group === name).length}</dd>
      </div>
    ))}
  </dl>
);

const PartRows = ({ shown }: { shown: readonly Part[] }) => (
  <ScrollArea className="rounded-[calc(var(--radius-xl)-1px)]">
    <Table aria-label="Parts in this price range" render={<div className="contents" />}>
      <TableHeader className="sticky top-0 z-1 bg-background shadow-[inset_0_-1px_var(--border)] [&_tr]:border-0">
        <TableRow>
          <TableHead className="h-9 text-xs">Part</TableHead>
          <TableHead className="h-9 text-xs @max-sm:hidden">Number</TableHead>
          <TableHead className="h-9 text-right text-xs">Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {shown.map(({ id, name, price }) => (
          <TableRow className="h-13.75" key={id}>
            <TableCell className="whitespace-normal font-medium leading-5">{name}</TableCell>
            <TableCell className="text-muted-foreground @max-sm:hidden">{id}</TableCell>
            <TableCell className="text-right font-medium">{euros(price)}</TableCell>
          </TableRow>
        ))}
        {shown.length === 0 && (
          <TableRow>
            <TableCell className="h-40 text-center text-muted-foreground" colSpan={3}>
              No part costs that much
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </ScrollArea>
);

export function Slider31() {
  const [range, setRange] = useState<Range>({ from: 1000, to: 6000 });
  const { from, to } = range;
  const shown = parts.filter(({ price }) => price >= from && price <= to);
  const hidden = parts.length - shown.length;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Catalog</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {shown.length} of {parts.length} parts
        </p>
      </FrameHeader>
      <div className="flex gap-1 @max-xl:flex-col">
        <FramePanel className="flex w-61 shrink-0 flex-col gap-4 p-4 @max-xl:w-full">
          <Fieldset className="flex min-w-0 flex-col gap-4">
            <FieldsetLegend className="font-medium text-sm">Price</FieldsetLegend>
            <PriceSlider {...range} onChange={setRange} />
            <div className="flex gap-2">
              <PriceField
                max={to - 1}
                min={0}
                name="From"
                onCommit={(value) => setRange({ from: value ?? 0, to })}
                value={from}
              />
              <PriceField
                max={highest}
                min={from + 1}
                name="To"
                onCommit={(value) => setRange({ from, to: value ?? highest })}
                value={to}
              />
            </div>
          </Fieldset>
          <GroupCounts shown={shown} />
          <div className="mt-auto flex items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm tabular-nums">
              {hidden} {hidden === 1 ? 'is' : 'are'} hidden
            </p>
            <Button
              disabled={hidden === 0}
              onClick={() => setRange({ from: 0, to: highest })}
              size="sm"
              variant="outline"
            >
              Show all
            </Button>
          </div>
        </FramePanel>
        {/* As tall as the filter next to it. A longer list scrolls inside. */}
        <FramePanel className="min-h-92 min-w-0 flex-1 p-0 @max-xl:h-64 @max-xl:min-h-0 @max-xl:flex-none">
          <div className="absolute inset-0">
            <PartRows shown={shown} />
          </div>
        </FramePanel>
      </div>
    </Frame>
  );
}
