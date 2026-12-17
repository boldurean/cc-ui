'use client';

import { CheckIcon, TruckIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

const stops = [
  {
    name: 'Ordered',
    note: 'By Vasilii Boldurean, from Hartmann',
    time: '9 December',
    state: 'done',
  },
  { name: 'Packed', note: '36 kg on one pallet', time: '9:12', state: 'done' },
  { name: 'On the truck', note: 'Left the supplier on time', time: '10:30', state: 'done' },
  { name: 'Past Naas', note: '40 minutes to go', time: 'Now', state: 'now' },
  { name: 'Dublin, gate 2', note: 'Tim Collins signs for it', time: '14:00', state: 'next' },
] as const;

type Stop = (typeof stops)[number];

const looks = {
  done: {
    said: 'Done',
    line: 'before:bg-primary',
    mark: 'border-primary bg-primary text-primary-foreground',
    name: 'font-medium',
    time: 'text-muted-foreground',
  },
  now: {
    said: 'Here now',
    line: 'before:bg-border',
    mark: 'border-primary text-primary',
    name: 'font-semibold',
    time: 'font-semibold',
  },
  next: {
    said: 'Still to come',
    line: 'before:bg-border',
    mark: 'border-input',
    name: 'text-muted-foreground',
    time: 'text-muted-foreground',
  },
} as const;

const StopMark = ({ state }: Pick<Stop, 'state'>) => (
  <span
    className={`mt-px flex size-4.5 shrink-0 items-center justify-center rounded-full border-2 ${looks[state].mark}`}
  >
    {state === 'done' && <CheckIcon aria-hidden="true" className="size-3" strokeWidth={3} />}
    {state === 'now' && <span aria-hidden="true" className="size-2 rounded-full bg-current" />}
    <span className="sr-only">{looks[state].said}</span>
  </span>
);

const StopRow = ({ name, note, time, state }: Stop) => (
  <li
    aria-current={state === 'now' ? 'step' : undefined}
    className={`relative flex gap-3.5 pb-6 before:absolute before:start-2 before:top-5 before:bottom-0 before:w-0.5 last:pb-0 last:before:hidden ${looks[state].line}`}
  >
    <StopMark state={state} />
    <div className="min-w-0 flex-1">
      <p className={`leading-5 ${looks[state].name}`}>{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
    </div>
    <p className={`shrink-0 tabular-nums leading-5 ${looks[state].time}`}>{time}</p>
  </li>
);

const Receiver = () => (
  <div className="mx-6 flex items-center gap-3 border-t py-4 text-sm">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(9)]">
      <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
        TC
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0">
      <p className="font-medium leading-5">Tim Collins</p>
      <p className="text-muted-foreground text-xs leading-4">Field engineer, waits at gate 2</p>
    </div>
  </div>
);

export function Sheet6() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText('https://example.com/parcels/PO-48213');
    setCopied(true);
  };

  return (
    <Sheet onOpenChange={() => setCopied(false)}>
      <SheetTrigger render={<Button icon={<TruckIcon aria-hidden="true" />} variant="outline" />}>
        Where is PO-48213?
      </SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>PO-48213</SheetTitle>
          <SheetDescription>Here at about 14:00, 6 boxes with 240 patch cables</SheetDescription>
        </SheetHeader>
        <SheetPanel className="text-sm" render={<ol />}>
          {stops.map((stop) => (
            <StopRow key={stop.name} {...stop} />
          ))}
        </SheetPanel>
        <Receiver />
        <SheetFooter className="sm:*:flex-1">
          <Button onClick={copy} variant="outline">
            <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
          </Button>
          <Button variant="outline">Call Tim</Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
