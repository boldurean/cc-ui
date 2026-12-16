'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Frame, FrameFooter } from '@/registry/default/ui/frame';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/registry/default/ui/pagination';

type Sheet = { name: string; lines: Record<string, string> };

const sheets: Sheet[] = [
  {
    name: 'Address',
    lines: { From: 'Hartmann', 'Deliver to': 'Dublin', Arrives: '15 December', Boxes: '14' },
  },
  {
    name: 'Small parts',
    lines: {
      'Rail kit, 2U': '× 12',
      'Cage nuts, 100': '× 3',
      'Power cable set': '× 24',
      'Docking station': '× 6',
    },
  },
  {
    name: 'Cables',
    lines: { 'Patch cable, 1 m': '× 60', 'Patch cable, 3 m': '× 40', 'Fiber cable, 3 m': '× 15' },
  },
  {
    name: 'Servers',
    lines: { 'Rack server, 1U': '× 4', 'Rack server, 2U': '× 1' },
  },
  {
    name: 'Signature',
    lines: { Boxes: '14', 'Received by': 'Tim Collins', On: '15 December' },
  },
];

const sheetAt = (place: number) => sheets.find((_, index) => index === place - 1);

type PaperProps = { sheet: Sheet; place: number };

// The paper keeps its size on a short page, and the last page has no other one behind it.
const Paper = ({ sheet, place }: PaperProps) => (
  <div className="relative mx-9 mt-5 mb-4 @max-2xs:mx-4">
    {place < sheets.length && (
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-2 rounded-sm border bg-background"
      />
    )}
    <div
      aria-live="polite"
      className="relative h-64 rounded-sm border bg-background p-5 shadow-xs/5"
    >
      <div className="flex justify-between gap-2 text-muted-foreground text-xs leading-4 tabular-nums">
        <p>Delivery note DN-2210</p>
        <p className="whitespace-nowrap">
          <span className="sr-only">Page </span>
          {place} of {sheets.length}
        </p>
      </div>
      <p className="mt-4 mb-2 font-semibold text-base leading-5">{sheet.name}</p>
      <dl className="text-sm tabular-nums leading-5">
        {Object.entries(sheet.lines).map(([name, value]) => (
          <div className="flex justify-between gap-3 border-t py-2" key={name}>
            <dt>{name}</dt>
            <dd className="whitespace-nowrap">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

type TurnProps = { next?: boolean; place: number; onTurn: (place: number) => void };

const SheetLink = ({ next = false, onTurn, place }: TurnProps) => {
  const sheet = sheetAt(place);
  if (sheet === undefined) return null;

  return (
    <PaginationItem className={next ? 'ms-auto' : undefined}>
      <PaginationLink
        className="sm:px-2"
        href={`?page=${place}`}
        onClick={(event) => {
          event.preventDefault();
          onTurn(place);
        }}
        rel={next ? 'next' : 'prev'}
        size="default"
      >
        {!next && <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />}
        <span>
          <span className="sr-only">{next ? 'Next page: ' : 'Previous page: '}</span>
          {sheet.name}
        </span>
        {next && <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />}
      </PaginationLink>
    </PaginationItem>
  );
};

export function Pagination12() {
  const [place, setPlace] = useState(2);
  const sheet = sheetAt(place);

  return (
    <Frame className="@container w-full max-w-82 border">
      {sheet && <Paper place={place} sheet={sheet} />}
      <FrameFooter className="p-1">
        <Pagination aria-label="Pages of the delivery note">
          <PaginationContent className="w-full">
            <SheetLink onTurn={setPlace} place={place - 1} />
            <SheetLink next onTurn={setPlace} place={place + 1} />
          </PaginationContent>
        </Pagination>
      </FrameFooter>
    </Frame>
  );
}
