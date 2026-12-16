'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
} from '@/registry/default/ui/progress';

const people = [
  {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    role: 'Site lead',
    signed: '09:12',
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    name: 'Fergal Coffey',
    initials: 'FC',
    role: 'Purchasing',
    signed: '10:40',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  {
    name: 'Tim Collins',
    initials: 'TC',
    role: 'Field engineer',
    signed: null,
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
];

const signed = people.filter((person) => person.signed !== null).length;

const Signed = ({ time }: { time: string }) => (
  <p className="flex items-center gap-2 text-muted-foreground text-sm tabular-nums">
    <CheckIcon aria-hidden="true" className="size-4 text-success-foreground" />
    Signed {time}
  </p>
);

// The button stays in its place after the press, so the keyboard does not lose it.
const RemindButton = ({ name }: { name: string }) => {
  const [reminded, setReminded] = useState(false);

  return (
    <>
      <span className="sr-only">Not signed yet</span>
      <Button
        disabled={reminded}
        focusableWhenDisabled
        onClick={() => setReminded(true)}
        size="sm"
        variant="outline"
      >
        {reminded ? 'Reminded' : 'Remind'}
        <span className="sr-only"> {name}</span>
      </Button>
      <span aria-live="polite" className="sr-only">
        {reminded ? `${name} got a reminder` : null}
      </span>
    </>
  );
};

const PersonRow = ({ initials, name, role, signed: time, tone }: (typeof people)[number]) => (
  <li className="flex min-h-18 flex-wrap items-center gap-x-3 gap-y-1.5 border-t px-4 py-3">
    <Avatar
      aria-hidden="true"
      className={`[--avatar-size:--spacing(9)] ${time === null ? 'opacity-40' : ''}`}
    >
      <AvatarFallback className={tone}>{initials}</AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{role}</p>
    </div>
    <div className="@max-xs:basis-full @max-xs:ps-12">
      {time === null ? <RemindButton name={name} /> : <Signed time={time} />}
    </div>
  </li>
);

const Order = () => (
  <div className="flex flex-col gap-3 p-4">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="font-semibold text-base leading-5">2 rack servers, 2U</p>
        <p className="text-muted-foreground text-xs leading-4">SR-220</p>
      </div>
      <p className="font-semibold text-lg leading-5 tabular-nums">€11,600</p>
    </div>
    <Progress
      className="flex-row items-center gap-3"
      locale="en"
      max={people.length}
      value={signed}
    >
      <ProgressTrack className="h-2 flex-1">
        <ProgressIndicator className="rounded-full" />
      </ProgressTrack>
      <ProgressLabel className="shrink-0 font-normal text-muted-foreground text-xs tabular-nums">
        {signed} of {people.length} signed
      </ProgressLabel>
    </Progress>
  </div>
);

export function Avatar27() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
        <FrameTitle>Order PO-48213</FrameTitle>
        <p className="text-muted-foreground text-sm">Hartmann</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <Order />
        <ul aria-label="Who has to sign">
          {people.map((person) => (
            <PersonRow key={person.initials} {...person} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
