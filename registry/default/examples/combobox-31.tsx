'use client';

import type { DateRange } from '@daypicker/react';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

type Period = { from: Date; to: Date };
type Person = { name: string; initials: string; color: string; away?: Period };

const today = new Date(2026, 11, 15);

const people: Person[] = [
  {
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
    away: { from: new Date(2026, 11, 14), to: new Date(2026, 11, 18) },
  },
  {
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    away: { from: new Date(2026, 11, 21), to: new Date(2026, 11, 23) },
  },
];

const shortDay = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const longDay = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const sameDay = (one: Date, other: Date) => one.getTime() === other.getTime();

const nameOf = ({ from, to }: Period) => {
  const last = `${longDay.format(to)} ${to.getFullYear()}`;
  if (sameDay(from, to)) return last;
  return `${from.getMonth() === to.getMonth() ? from.getDate() : longDay.format(from)} – ${last}`;
};

const awayIn = ({ away }: Person, { from, to }: Period) =>
  away !== undefined && away.from <= to && away.to >= from ? away : null;

const noteOf = (person: Person, period: Period) => {
  const away = awayIn(person, period);
  if (away !== null && away.from > period.from) return `Away from ${shortDay.format(away.from)}`;
  if (away !== null) return `Away until ${shortDay.format(away.to)}`;
  if (sameDay(period.from, period.to)) return 'Here that day';
  const next = new Date(
    period.from.getFullYear(),
    period.from.getMonth(),
    period.from.getDate() + 1
  );
  return sameDay(next, period.to) ? 'Here both days' : 'Here all that time';
};

type TimeOffProps = { range: DateRange; period: Period; onChange: (range: DateRange) => void };

const TimeOff = ({ range, period, onChange }: TimeOffProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: DateRange) => {
    onChange(next);
    setOpen(next.to === undefined);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="time-off" id="time-off-label">
        My time off
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby="time-off-label time-off"
          id="time-off"
          render={<Button className="w-full justify-start font-normal" variant="outline" />}
        >
          <CalendarIcon aria-hidden="true" />
          {nameOf(period)}
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
          <Calendar
            autoFocus
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{ day_button: 'w-full', month_grid: 'w-full' }}
            defaultMonth={period.from}
            disabled={{ before: today }}
            mode="range"
            onSelect={pick}
            required
            resetOnSelect
            selected={range}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

const PersonItem = ({ person, period }: { person: Person; period: Period }) => (
  <ComboboxItem className="py-1.5" disabled={awayIn(person, period) !== null} value={person}>
    <span className="flex items-center gap-3">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className={`text-[.625rem] ${person.color}`}>
          {person.initials}
        </AvatarFallback>
      </Avatar>
      <span className="min-w-0">
        <span className="block text-sm leading-5">{person.name}</span>
        <span className="block text-muted-foreground text-xs leading-4">
          {noteOf(person, period)}
        </span>
      </span>
    </span>
  </ComboboxItem>
);

const HandOver = ({ period }: { period: Period }) => {
  const [person, setPerson] = useState<Person | null>(null);
  const isAway = person !== null && awayIn(person, period) !== null;

  return (
    <Field invalid={isAway}>
      <FieldLabel>Hand over 5 tickets to</FieldLabel>
      <Combobox
        autoHighlight
        itemToStringLabel={({ name }: Person) => name}
        items={people}
        onValueChange={setPerson}
        value={person}
      >
        <ComboboxInput
          placeholder="e.g. Michael Lever"
          triggerProps={{ 'aria-label': 'Show all people' }}
        />
        <ComboboxPopup>
          <ComboboxEmpty>No people match</ComboboxEmpty>
          <ComboboxList>
            {(item: Person) => <PersonItem key={item.name} period={period} person={item} />}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      {isAway ? (
        <FieldError match>{person.name} is away then, pick again</FieldError>
      ) : (
        <FieldDescription aria-live="polite">
          {person === null
            ? 'They stay with you until you pick'
            : `${person.name} has them from ${longDay.format(period.from)}`}
        </FieldDescription>
      )}
    </Field>
  );
};

export function Combobox31() {
  const [range, setRange] = useState<DateRange>({
    from: new Date(2026, 11, 17),
    to: new Date(2026, 11, 18),
  });
  const { from = today, to = from } = range;
  const period = { from, to };

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <TimeOff onChange={setRange} period={period} range={range} />
      <HandOver period={period} />
    </div>
  );
}
