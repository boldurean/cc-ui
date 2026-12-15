'use client';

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

// Hours are what each person works this week without this shift.
const people = [
  {
    id: 'VB',
    name: 'Vasilii Boldurean',
    role: 'Site lead',
    hours: 8,
    off: false,
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    id: 'TC',
    name: 'Tim Collins',
    role: 'Field engineer',
    hours: 6,
    off: false,
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    id: 'ML',
    name: 'Michael Lever',
    role: 'Service desk',
    hours: 8,
    off: false,
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    id: 'FC',
    name: 'Fergal Coffey',
    role: 'Purchasing',
    hours: 24,
    off: true,
    color: 'bg-muted text-muted-foreground',
  },
];

const shiftHours = 8;
const places = ['first', 'second', 'third'];
const stillToPick = [
  'The shift is full',
  'One more person to pick',
  'Two more people to pick',
  'Three people to pick',
];

type Person = (typeof people)[number];

const PersonRow = ({ person, picked }: { person: Person; picked: boolean }) => {
  const { id, name, role, hours, off, color } = person;

  return (
    <Label className="gap-3 border-t px-4 py-3 has-data-disabled:text-muted-foreground">
      <Checkbox disabled={off} value={id} />
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className={`text-[.625rem] ${color}`}>{id}</AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-1 justify-between gap-3 text-sm leading-5 @max-sm:flex-col @max-sm:gap-0">
        {name}
        <span className="font-normal text-muted-foreground tabular-nums @max-sm:text-xs @max-sm:leading-4">
          {off ? (
            'Day off'
          ) : (
            <>
              <span className="@max-sm:hidden">{role}, </span>
              {hours + (picked ? shiftHours : 0)} hours this week
            </>
          )}
        </span>
      </span>
    </Label>
  );
};

const ShiftPlaces = ({ crew }: { crew: Person[] }) => (
  <div
    aria-hidden="true"
    className="flex shrink-0 gap-2 [--avatar-size:--spacing(10)] @max-sm:[--avatar-size:--spacing(7)]"
  >
    {crew.map(({ id, color }) => (
      <Avatar key={id}>
        <AvatarFallback className={color}>{id}</AvatarFallback>
      </Avatar>
    ))}
    {places.slice(crew.length).map((place) => (
      <span
        className="size-(--avatar-size) rounded-full border border-muted-foreground/48 border-dashed"
        key={place}
      />
    ))}
  </div>
);

export function CheckboxGroup10() {
  const [picked, setPicked] = useState(['VB', 'TC']);
  const [sent, setSent] = useState(false);
  const crew = people.filter(({ id }) => picked.includes(id));

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle id="early-shift">Early shift, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">
          <span className="@max-sm:hidden">Wednesday, </span>16 December
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="flex items-center justify-between gap-3 p-4">
          <div>
            <p className="font-semibold text-base tabular-nums leading-5">6:00 – 14:00</p>
            <p aria-live="polite" className="text-muted-foreground text-sm leading-5">
              {stillToPick.at(places.length - crew.length)}
            </p>
          </div>
          <ShiftPlaces crew={crew} />
        </div>
        <CheckboxGroup
          aria-labelledby="early-shift"
          className="items-stretch gap-0"
          onValueChange={(next) => {
            setPicked(next);
            setSent(false);
          }}
          value={picked}
        >
          {people.map((person) => (
            <PersonRow key={person.id} person={person} picked={picked.includes(person.id)} />
          ))}
        </CheckboxGroup>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {sent ? 'The plan is on its way' : 'They get the plan by email'}
        </p>
        <Button disabled={crew.length === 0} onClick={() => setSent(true)} variant="outline">
          Save shift
        </Button>
      </FrameFooter>
    </Frame>
  );
}
