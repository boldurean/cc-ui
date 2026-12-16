'use client';

import { SearchIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteSeparator,
  AutocompleteStatus,
} from '@/registry/default/ui/autocomplete';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Separator } from '@/registry/default/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

// A part without a code is one that people wrote in their own words. It has no price yet.
type Part = { name: string; code?: string; stock?: number; price?: number };
type Line = Part & { qty: number };

const most = 5;

// The parts that people order most often come first.
const usualParts: Part[] = [
  { name: 'Patch cable, 3 m', code: 'PC-204', stock: 340, price: 4 },
  { name: 'Patch cable, 1 m', code: 'PC-201', stock: 60, price: 2 },
  { name: 'Fiber cable, 3 m', code: 'FC-210', stock: 96, price: 6 },
  { name: 'Fiber cable, 1 m', code: 'FC-205', stock: 85, price: 5 },
  { name: 'Power cable set', code: 'PW-112', stock: 40, price: 12.5 },
  { name: 'Rack server, 1U', code: 'SR-110', stock: 12, price: 3420 },
  { name: 'Rack, 42U', code: 'RA-420', stock: 8, price: 1250 },
  { name: 'SSD, 960 GB', code: 'SD-018', stock: 24, price: 50 },
];

const cables = [
  { kind: 'Patch cable', letters: 'PC', stock: 45, base: 1, perMeter: 1 },
  { kind: 'Fiber cable', letters: 'FC', stock: 30, base: 4.5, perMeter: 0.5 },
  { kind: 'Power cable', letters: 'PW', stock: 25, base: 3, perMeter: 1 },
  { kind: 'Display cable', letters: 'DC', stock: 18, base: 6, perMeter: 1 },
  { kind: 'Serial cable', letters: 'SC', stock: 10, base: 4, perMeter: 0.5 },
  { kind: 'Stacking cable', letters: 'ST', stock: 14, base: 20, perMeter: 2 },
  { kind: 'Audio cable', letters: 'AC', stock: 16, base: 2, perMeter: 0.5 },
  { kind: 'Sensor cable', letters: 'SE', stock: 22, base: 3, perMeter: 0.5 },
  { kind: 'Ground cable', letters: 'GC', stock: 35, base: 2, perMeter: 1 },
  { kind: 'Outdoor cable', letters: 'OC', stock: 12, base: 5, perMeter: 1.5 },
  { kind: 'Flat cable', letters: 'FL', stock: 20, base: 1.5, perMeter: 1 },
];

const longCables: Part[] = cables.flatMap(({ kind, letters, stock, base, perMeter }) =>
  [5, 10, 15].map((length) => ({
    name: `${kind}, ${length} m`,
    code: `${letters}-${300 + length}`,
    stock,
    price: base + perMeter * length,
  }))
);

const catalog = [...usualParts, ...longCables];

const firstLines: Line[] = [
  { name: 'Rack server, 1U', code: 'SR-110', price: 3420, qty: 2 },
  { name: 'Rack, 42U', code: 'RA-420', price: 1250, qty: 1 },
];

const partsFor = (text: string) =>
  catalog.filter(({ name, code }) => `${name} ${code}`.toLowerCase().includes(text.toLowerCase()));

const money = (amount: number, digits = 2) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;

// A part that is on the order already gets one more. Anything else becomes a new line.
const withPart = (lines: Line[], name: string): Line[] => {
  if (lines.some((line) => line.name === name)) {
    return lines.map((line) => (line.name === name ? { ...line, qty: line.qty + 1 } : line));
  }
  const part = catalog.find((known) => known.name === name) ?? { name };
  return [...lines, { ...part, qty: 1 }];
};

const statusFor = (count: number) => {
  if (count === 0) return 'Not in the catalog, so Hartmann sets the price';
  return count > most ? `${count} found, type more to narrow` : `${count} found`;
};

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

const PartItem = ({ part, query }: { part: Part; query: string }) => (
  <AutocompleteItem
    className="grid grid-cols-[minmax(0,1fr)_auto] @min-[22rem]:grid-cols-[minmax(0,1fr)_4rem_5.5rem_3.5rem] gap-2 tabular-nums"
    value={part}
  >
    <span className="truncate">
      <Match query={query} text={part.name} />
    </span>
    <span className="@max-[22rem]:hidden text-muted-foreground text-xs">{part.code}</span>
    <span className="@max-[22rem]:hidden text-end text-muted-foreground text-xs">
      {part.stock} in stock
    </span>
    <span className="text-end">{money(part.price ?? 0)}</span>
  </AutocompleteItem>
);

const PartField = ({ onAdd }: { onAdd: (name: string) => void }) => {
  const [text, setText] = useState('');
  const query = text.trim();
  const found = partsFor(query);

  return (
    <Autocomplete
      autoHighlight
      filter={null}
      items={found.length > 0 ? found : [{ name: query }]}
      itemToStringValue={({ name }: Part) => name}
      limit={most}
      // A picked part moves to the order, and the field is empty for the next one.
      onValueChange={(next, { reason }) => {
        const isPicked = reason === 'item-press';
        setText(isPicked ? '' : next);
        if (isPicked) onAdd(next);
      }}
      openOnInputClick
      value={text}
    >
      <AutocompleteInput
        aria-label="Find a part for the order"
        placeholder="e.g. cable"
        startAddon={<SearchIcon />}
      />
      <AutocompletePopup>
        <AutocompleteList className="@container">
          {(part: Part) =>
            part.code === undefined ? (
              <AutocompleteItem key="own" value={part}>
                <span className="truncate">Add “{part.name}” in your own words</span>
              </AutocompleteItem>
            ) : (
              <PartItem key={part.code} part={part} query={query} />
            )
          }
        </AutocompleteList>
        <AutocompleteSeparator className="my-0" />
        <AutocompleteStatus className="py-2.5">{statusFor(found.length)}</AutocompleteStatus>
      </AutocompletePopup>
    </Autocomplete>
  );
};

const Lines = ({ lines, digits }: { lines: Line[]; digits: number }) => (
  <Table aria-label="Parts on the order">
    <TableHeader>
      <TableRow>
        <TableHead>Part</TableHead>
        <TableHead className="text-right">Qty</TableHead>
        <TableHead className="@max-md:hidden text-right">Price</TableHead>
        <TableHead className="text-right">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {lines.map(({ name, code, price, qty }) => (
        <TableRow key={name}>
          <TableCell className="w-full whitespace-normal leading-5">
            <span className="font-medium">{name}</span>
            <span className="@max-md:hidden ms-2 text-muted-foreground text-xs">{code}</span>
          </TableCell>
          <TableCell className="text-right">{qty}</TableCell>
          <TableCell className="@max-md:hidden text-right">
            {price === undefined ? '–' : money(price, digits)}
          </TableCell>
          <TableCell className="text-right">
            {price === undefined ? '–' : money(price * qty, digits)}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const Sums = ({ lines, digits }: { lines: Line[]; digits: number }) => {
  const count = lines.reduce((sum, { qty }) => sum + qty, 0);
  const goods = money(
    lines.reduce((sum, { qty, price = 0 }) => sum + qty * price, 0),
    digits
  );
  return (
    <dl className="grid grid-cols-[1fr_auto] gap-y-2.5 text-sm tabular-nums">
      <dt className="text-muted-foreground">{count} items</dt>
      <dd className="text-end">{goods}</dd>
      <dt className="text-muted-foreground">Delivery</dt>
      <dd className="text-end">{money(0, digits)}</dd>
      <dt className="border-t pt-3 font-semibold">Total</dt>
      <dd className="border-t pt-3 text-end font-semibold">{goods}</dd>
    </dl>
  );
};

export function Autocomplete28() {
  const [lines, setLines] = useState(firstLines);
  const isOpenPrice = lines.some(({ price }) => price === undefined);
  // Cents show in every row or in none, so the numbers line up.
  const digits = lines.every(({ price = 0 }) => Number.isInteger(price)) ? 0 : 2;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 py-0 ps-4 pe-2">
        <FrameTitle>New order, Hartmann</FrameTitle>
        <Button size="sm" variant="outline">
          Save draft
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Lines digits={digits} lines={lines} />
        <Separator />
        <div className="max-w-101 p-2">
          <PartField onAdd={(name) => setLines(withPart(lines, name))} />
        </div>
        <Separator />
        <div className="flex @max-md:flex-col justify-between gap-5 p-4">
          <p aria-live="polite" className="max-w-56 text-muted-foreground text-xs leading-4">
            {isOpenPrice
              ? 'Hartmann still sets the prices with a dash'
              : 'Not in the catalog? Write it in your own words'}
          </p>
          <div className="flex @md:w-50 flex-col gap-5">
            <Sums digits={digits} lines={lines} />
            <Button className="@md:self-end">Send order</Button>
          </div>
        </div>
      </FramePanel>
    </Frame>
  );
}
