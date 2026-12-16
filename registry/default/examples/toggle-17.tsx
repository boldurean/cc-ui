'use client';

import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';

const rows = [
  { name: 'A', aisleBelow: 'Cold aisle' },
  { name: 'B', aisleBelow: 'Hot aisle' },
  { name: 'C', aisleBelow: 'Cold aisle' },
  { name: 'D', aisleBelow: null },
];
const places = [1, 2, 3, 4, 5, 6, 7, 8];
const mine = ['A1', 'A2', 'A3', 'B5', 'B6', 'D7', 'D8'];

const looks = {
  plain: 'border-input',
  mine: 'border-primary bg-primary/8 font-semibold text-primary dark:bg-primary/16',
  other: 'bg-muted/48 text-muted-foreground',
} as const;

const Rack = ({ name, look }: { name: string; look: keyof typeof looks }) => (
  <li
    className={`grid h-13.5 place-items-center rounded-md border text-xs tabular-nums transition-colors @max-sm:h-10 @max-sm:rounded-sm ${looks[look]}`}
  >
    <span>
      {name}
      {look === 'mine' && <span className="sr-only">, mine</span>}
    </span>
  </li>
);

const lookOf = (rack: string) => (mine.includes(rack) ? 'mine' : 'other');

export function Toggle17() {
  const [onlyMine, setOnlyMine] = useState(true);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2 py-0 ps-4 pe-2">
        <FrameTitle>Hall 1, Dublin</FrameTitle>
        <p className="flex-1 text-muted-foreground text-sm tabular-nums">
          <span className="@max-2xs:sr-only">{rows.length * places.length} racks</span>
        </p>
        <Toggle onPressedChange={setOnlyMine} pressed={onlyMine} size="sm" variant="outline">
          Mine
          <span className="font-normal text-muted-foreground tabular-nums">{mine.length}</span>
        </Toggle>
      </FrameHeader>
      <FramePanel className="@max-sm:p-3">
        {rows.map(({ name, aisleBelow }) => (
          <div key={name}>
            <ul aria-label={`Row ${name}`} className="grid grid-cols-8 gap-1.5 @max-sm:gap-1">
              {places.map((place) => (
                <Rack
                  key={place}
                  look={onlyMine ? lookOf(`${name}${place}`) : 'plain'}
                  name={`${name}${place}`}
                />
              ))}
            </ul>
            {aisleBelow !== null && (
              <p className="py-2.5 text-center text-muted-foreground text-xs leading-4">
                {aisleBelow}
              </p>
            )}
          </div>
        ))}
      </FramePanel>
    </Frame>
  );
}
