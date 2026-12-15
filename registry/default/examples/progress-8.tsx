'use client';

import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';

const vasilii = {
  name: 'Vasilii Boldurean',
  initials: 'VB',
  ink: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};
const michael = {
  name: 'Michael Lever',
  initials: 'ML',
  ink: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
};
const fergal = {
  name: 'Fergal Coffey',
  initials: 'FC',
  ink: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
};

type Person = typeof vasilii;
type Row = { name: string; counted: number; total: number; person: Person | null };

const atStart: Row[] = [
  { name: 'Row A', counted: 40, total: 40, person: vasilii },
  { name: 'Row B', counted: 28, total: 40, person: michael },
  { name: 'Row C', counted: 12, total: 32, person: fergal },
  { name: 'Row D', counted: 0, total: 24, person: null },
];

const Counter = ({ person }: { person: Person | null }) =>
  person === null ? (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-input border-dashed text-muted-foreground">
      <PlusIcon aria-hidden="true" className="size-3.5" />
    </span>
  ) : (
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${person.ink}`}>{person.initials}</AvatarFallback>
    </Avatar>
  );

const RackRow = ({ row, onTake }: { row: Row; onTake: () => void }) => (
  <li className="flex items-center gap-3 border-t px-4 py-2">
    <Counter person={row.person} />
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{row.name}</p>
      <p aria-live="polite" className="truncate text-muted-foreground text-xs leading-4">
        {row.person?.name ?? `${row.total} devices, nobody yet`}
      </p>
    </div>
    {row.person === null ? (
      <Button aria-label={`Take it, ${row.name}`} onClick={onTake} size="sm" variant="outline">
        Take it
      </Button>
    ) : (
      <>
        <Progress
          aria-label={`${row.name} counted`}
          aria-valuetext={`${row.counted} of ${row.total}`}
          className="w-24 @max-sm:hidden"
          max={row.total}
          value={row.counted}
        >
          <ProgressTrack>
            <ProgressIndicator className="rounded-full bg-muted-foreground/72" />
          </ProgressTrack>
        </Progress>
        <p className="w-15 shrink-0 text-end text-sm tabular-nums">
          {row.counted} of {row.total}
        </p>
      </>
    )}
  </li>
);

export function Progress8() {
  const [rows, setRows] = useState(atStart);
  const counted = rows.reduce((sum, row) => sum + row.counted, 0);
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  const take = (name: string) =>
    setRows(rows.map((row) => (row.name === name ? { ...row, person: vasilii } : row)));

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Device count, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">Started at 7:30</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Progress
          aria-label="Devices counted"
          aria-valuetext={`${counted} of ${total} devices`}
          className="p-4"
          locale="en"
          max={total}
          value={counted}
        >
          <div className="flex items-baseline justify-between gap-2">
            <p className="flex items-baseline gap-1.5 text-muted-foreground text-sm">
              <span className="font-bold text-foreground text-xl tabular-nums">{counted}</span>
              of {total} devices
            </p>
            <ProgressValue className="font-semibold" />
          </div>
          <ProgressTrack className="h-2.5">
            <ProgressIndicator className="rounded-full" />
          </ProgressTrack>
        </Progress>
        <ul>
          {rows.map((row) => (
            <RackRow key={row.name} onTake={() => take(row.name)} row={row} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
