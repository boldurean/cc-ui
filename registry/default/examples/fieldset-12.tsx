'use client';

import { cn } from 'cn';
import { CalendarIcon, ClockIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);
const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const twoDigits = (value: number) => String(value).padStart(2, '0');
const timeOf = (date: Date) => `${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;

// Understands 22:00, 2200 and 22. Anything else gives nothing back.
const readTime = (text: string) => {
  const [, hours, minutes = '0'] = /^(\d{1,2})[:.]?(\d{2})?$/.exec(text.trim()) ?? [];
  if (hours === undefined || Number(hours) > 23 || Number(minutes) > 59) return undefined;
  return { hours: Number(hours), minutes: Number(minutes) };
};

const withTime = (day: Date, hours: number, minutes: number, later = 0) =>
  new Date(day.getFullYear(), day.getMonth(), day.getDate() + later, hours, minutes);

// The end always comes after the start. When its time is too early, it moves to the next day.
const endAfter = (from: Date, to: Date) => {
  const [hours, minutes] = [to.getHours(), to.getMinutes()];
  if (to > from) return to;
  const sameDay = withTime(from, hours, minutes);
  return sameDay > from ? sameDay : withTime(from, hours, minutes, 1);
};

const lengthOf = (from: Date, to: Date) => {
  const hours = (to.getTime() - from.getTime()) / 3_600_000;
  const text = hours.toLocaleString('en', { maximumFractionDigits: 1 });
  return `Closed for ${text} ${text === '1' ? 'hour' : 'hours'}`;
};

type MomentProps = { date: Date; onChange: (date: Date) => void };

const DayField = ({ date, firstDay, onChange }: MomentProps & { firstDay: Date }) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const pick = (day: Date) => {
    onChange(withTime(day, date.getHours(), date.getMinutes()));
    setOpen(false);
  };

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Label htmlFor={id} id={`${id}-label`}>
        Day
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby={`${id}-label ${id}`}
          id={id}
          render={
            <Button
              className="w-full font-normal *:data-[slot=button-label]:min-w-0 *:data-[slot=button-label]:flex-1 *:data-[slot=button-label]:justify-between"
              variant="outline"
            />
          }
        >
          <span className="truncate">
            <span className="@max-2xs:hidden">{weekdayFormat.format(date)} </span>
            {dayFormat.format(date)}
          </span>
          <CalendarIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-72">
          <Calendar
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{
              day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
              day_button: 'mx-auto',
              month_grid: 'w-full',
            }}
            defaultMonth={date}
            disabled={{ before: firstDay }}
            mode="single"
            onSelect={pick}
            required
            selected={date}
            startMonth={today}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

const TimeField = ({ date, onChange }: MomentProps) => {
  const [draft, setDraft] = useState<string | null>(null);
  // Words that are no time are dropped, and the last good time comes back.
  const finish = () => {
    const read = readTime(draft ?? '');
    setDraft(null);
    if (read) onChange(withTime(date, read.hours, read.minutes));
  };

  return (
    <Field className="min-w-0">
      <FieldLabel>Time</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoComplete="off"
          className="tabular-nums"
          onBlur={finish}
          onKeyDown={({ key }) => (key === 'Enter' ? finish() : undefined)}
          onValueChange={setDraft}
          value={draft ?? timeOf(date)}
        />
        <InputGroupAddon align="inline-end">
          <ClockIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
};

type EndProps = MomentProps & { name: string; firstDay: Date; mark: string };

const End = ({ name, date, firstDay, mark, onChange }: EndProps) => (
  <Fieldset className="group relative flex min-w-0 flex-col gap-3 ps-6 pb-4.5 last:pb-0">
    <span
      aria-hidden="true"
      className={cn('absolute start-0 top-1.25 size-2.5 rounded-full border-2', mark)}
    />
    <span
      aria-hidden="true"
      className="absolute start-1 top-5.25 bottom-0 w-0.5 rounded-full bg-border group-last:hidden"
    />
    <FieldsetLegend className="text-sm leading-5">{name}</FieldsetLegend>
    <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3 @max-sm:grid-cols-1">
      <DayField date={date} firstDay={firstDay} onChange={onChange} />
      <TimeField date={date} onChange={onChange} />
    </div>
  </Fieldset>
);

export function Fieldset12() {
  const [from, setFrom] = useState(new Date(2026, 11, 19, 22));
  const [to, setTo] = useState(new Date(2026, 11, 20, 4));
  const start = (next: Date) => {
    setFrom(next);
    setTo(endAfter(next, to));
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Close Hall 2 for work</FrameTitle>
        <p className="text-muted-foreground text-sm @max-2xs:hidden">Racks A1 to A4</p>
      </FrameHeader>
      <FramePanel className="p-4">
        <End date={from} firstDay={today} mark="border-primary" name="From" onChange={start} />
        <End
          date={to}
          firstDay={endAfter(from, withTime(from, to.getHours(), to.getMinutes()))}
          mark="border-primary bg-primary"
          name="To"
          onChange={(next) => setTo(endAfter(from, next))}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {lengthOf(from, to)}
        </p>
        <Button>Plan it</Button>
      </FrameFooter>
    </Frame>
  );
}
