'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

const days = [
  { name: 'Mon', date: 14 },
  { name: 'Tue', date: 15 },
  { name: 'Wed', date: 16 },
  { name: 'Thu', date: 17 },
  { name: 'Fri', date: 18 },
  { name: 'Sat', date: 19 },
  { name: 'Sun', date: 20 },
];
const today = 15;

const wholeWeek = 'col-span-7';
const fromToday = 'col-span-6 col-start-2';

// Monday is over, so a change counts from tonight.
const people = [
  {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    on: { words: 'Every night, 18:00 – 7:00', place: wholeWeek },
    off: { words: 'Free from tonight', place: fromToday },
  },
  {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
    on: { words: 'From tonight, 18:00 – 7:00', place: fromToday },
    off: { words: 'Free this week', place: wholeWeek },
  },
  {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    on: { words: 'From tonight, 18:00 – 7:00', place: fromToday },
    off: { words: 'Free this week', place: wholeWeek },
  },
];

type Person = (typeof people)[number];
type PersonProps = { person: Person; on: boolean; onChange: (on: boolean) => void };

const columns =
  'grid grid-cols-[9.25rem_1fr_auto] items-center gap-x-4 px-4 @max-lg:grid-cols-[1fr_auto]';

const Days = () => (
  <div aria-hidden="true" className={`${columns} h-9.5 text-muted-foreground text-xs leading-4`}>
    <div className="col-start-2 grid grid-cols-7 text-center tabular-nums @max-lg:col-span-2 @max-lg:col-start-1">
      {days.map(({ name, date }) => (
        <span className={date === today ? 'font-semibold text-foreground' : undefined} key={date}>
          <span className="@max-lg:hidden">{name} </span>
          {date}
        </span>
      ))}
    </div>
    {/* As wide as a switch, so the days stand above their nights. */}
    <span className="w-9.5 sm:w-7.5 @max-lg:hidden" />
  </div>
);

const PersonRow = ({ person, on, onChange }: PersonProps) => {
  const { name, initials, color } = person;
  const { words, place } = person[on ? 'on' : 'off'];

  return (
    <Field className={`${columns} gap-y-2.5 border-t py-3.5`}>
      <div className="flex items-center gap-2.5">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
        </Avatar>
        <FieldLabel>{name}</FieldLabel>
      </div>
      <div className="grid grid-cols-7 @max-lg:order-last @max-lg:col-span-2">
        <FieldDescription
          aria-live="polite"
          className={`rounded-md border px-2.5 py-1.5 leading-4 @max-2xs:px-1.5 ${place} ${on ? `border-transparent font-medium ${color}` : 'border-input border-dashed'}`}
        >
          {words}
        </FieldDescription>
      </div>
      <Switch checked={on} onCheckedChange={onChange} />
    </Field>
  );
};

const countWords = (count: number) => (count === 1 ? '1 person' : `${count} people`);

export function Switch19() {
  const [onCall, setOnCall] = useState(['Tim Collins', 'Anton Klymko']);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>On call this week</FrameTitle>
        <p
          aria-live="polite"
          className={`text-sm ${onCall.length === 0 ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
        >
          {onCall.length === 0 ? 'Nobody' : countWords(onCall.length)}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Days />
        {people.map((person) => (
          <PersonRow
            key={person.name}
            on={onCall.includes(person.name)}
            onChange={(on) =>
              setOnCall((names) =>
                on ? [...names, person.name] : names.filter((name) => name !== person.name)
              )
            }
            person={person}
          />
        ))}
      </FramePanel>
    </Frame>
  );
}
