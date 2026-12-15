'use client';

import { ScanBarcodeIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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

const tim = {
  name: 'Tim',
  initials: 'TC',
  color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};
const vasilii = {
  name: 'Vasilii',
  initials: 'VB',
  color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};

const jobs = [
  { id: 'count', name: 'Count the boxes', size: '14 boxes' },
  { id: 'damage', name: 'Look for damage', size: '14 boxes' },
  { id: 'note', name: 'Match the delivery note', size: '2 pages' },
  { id: 'scan', name: 'Scan serial numbers', size: '14 boxes' },
  { id: 'labels', name: 'Print device labels', size: '14 labels', later: 'After the scan' },
];

type Tick = { person: typeof tim; at: string };
type Ticks = Record<string, Tick | undefined>;

const firstTicks: Ticks = {
  count: { person: tim, at: '9:12' },
  damage: { person: tim, at: '9:20' },
  note: { person: vasilii, at: '9:34' },
};

// Vasilii is signed in, so a new tick carries that name.
const newTick: Tick = { person: vasilii, at: 'just now' };

type RowProps = { job: (typeof jobs)[number]; next: boolean; tick: Tick | undefined };

const JobRow = ({ job: { id, name, size, later }, next, tick }: RowProps) => {
  const waiting = next ? `Next, ${size}` : (later ?? size);

  return (
    <Label className="gap-3 border-t px-4 py-2 first:border-t-0">
      <Checkbox value={id} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-sm leading-5">{name}</span>
        <span className="font-normal text-muted-foreground text-xs tabular-nums leading-4">
          {tick ? `${tick.person.name}, ${tick.at}` : waiting}
        </span>
      </span>
      {tick && (
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
          <AvatarFallback className={`text-[.625rem] ${tick.person.color}`}>
            {tick.person.initials}
          </AvatarFallback>
        </Avatar>
      )}
    </Label>
  );
};

export function CheckboxGroup8() {
  const [ticks, setTicks] = useState(firstTicks);
  const done = jobs.filter(({ id }) => ticks[id] !== undefined);
  const next = jobs.find(({ id }) => ticks[id] === undefined);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle id="goods-in">Goods in, PO-48213</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {done.length} of {jobs.length}
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <CheckboxGroup
          aria-labelledby="goods-in"
          className="items-stretch gap-0"
          onValueChange={(ids) =>
            setTicks(Object.fromEntries(ids.map((id) => [id, ticks[id] ?? newTick])))
          }
          value={done.map(({ id }) => id)}
        >
          {jobs.map((job) => (
            <JobRow job={job} key={job.id} next={job === next} tick={ticks[job.id]} />
          ))}
        </CheckboxGroup>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm">From Hartmann</p>
        <Button variant="outline">
          <ScanBarcodeIcon aria-hidden="true" />
          Scan
        </Button>
      </FrameFooter>
    </Frame>
  );
}
