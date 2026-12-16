'use client';

import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';

const lines = [
  { name: 'Patch cable, 3 m', count: 20, price: 4 },
  { name: 'Rail kit, 2U', count: 4, price: 5 },
  { name: 'Power cable set', count: 4, price: 12.5 },
];

type Line = (typeof lines)[number];

const piecesInAll = lines.reduce((sum, { count }) => sum + count, 0);
const costInAll = lines.reduce((sum, { count, price }) => sum + count * price, 0);
const inEuros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// The price keeps its place while it is hidden, so no line of the note moves.
const NoteLine = ({ line, priced }: { line: Line; priced: boolean }) => (
  <li className="relative flex h-9 items-center gap-2 border-t">
    <span className="w-5 text-end text-muted-foreground tabular-nums">{line.count}</span>
    <span className="flex-1">{line.name}</span>
    <span className={`pe-2.5 text-primary tabular-nums ${priced ? '' : 'invisible'}`}>
      {inEuros(line.count * line.price)}
    </span>
  </li>
);

const NoteTotal = ({ priced }: { priced: boolean }) => (
  <p className="relative flex h-10 items-center justify-between border-input border-t font-semibold">
    Total
    <span
      aria-live="polite"
      className={`pe-2.5 tabular-nums ${priced ? 'text-primary' : 'text-foreground'}`}
    >
      {priced ? inEuros(costInAll) : `${piecesInAll} pieces`}
    </span>
  </p>
);

export function Toggle16() {
  const [priced, setPriced] = useState(true);

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Delivery note</FrameTitle>
        <Toggle onPressedChange={setPriced} pressed={priced} size="sm" variant="outline">
          Prices
        </Toggle>
      </FrameHeader>
      <FramePanel className="pe-3 pb-4 @max-2xs:ps-3">
        <p className="font-semibold text-base leading-5">PO-48216</p>
        <p className="text-muted-foreground text-xs leading-4">Dublin, 15 December 2026</p>
        <div className="relative mt-4 text-sm">
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 end-0 w-21 rounded-md bg-primary/4 transition-opacity dark:bg-primary/16 @max-2xs:w-18 ${priced ? '' : 'opacity-0'}`}
          />
          <ul>
            {lines.map((line) => (
              <NoteLine key={line.name} line={line} priced={priced} />
            ))}
          </ul>
          <NoteTotal priced={priced} />
        </div>
        <p className="mt-7 flex items-center gap-2 pe-2 text-muted-foreground text-xs leading-4">
          Received by
          <span aria-hidden="true" className="h-px flex-1 bg-input" />
        </p>
      </FramePanel>
    </Frame>
  );
}
