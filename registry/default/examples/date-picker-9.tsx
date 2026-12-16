'use client';

import { CalendarIcon } from 'lucide-react';
import { type RefObject, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const times = ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00'];

// Times that are gone on a day of the week, Sunday first.
const busyOn = [[], ['9:00', '13:00'], ['10:00'], ['9:00', '14:00'], ['11:00'], ['12:00'], []];

const today = new Date(2026, 11, 15);
const closed = [{ dayOfWeek: [0, 6] }, new Date(2026, 11, 25), new Date(2027, 0, 1)];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const halfAfter = (time: string) => time.replace(':00', ':30');

type DayFieldProps = { day: Date; onChange: (day: Date) => void };

const DayField = ({ day, onChange }: DayFieldProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Label htmlFor="call-day" id="call-day-label">
        Day
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby="call-day-label call-day"
          id="call-day"
          render={
            <Button
              className="w-full justify-start font-normal *:data-[slot=button-label]:min-w-0"
              variant="outline"
            />
          }
        >
          <CalendarIcon aria-hidden="true" />
          <span className="truncate">
            {dayFormat.format(day)} {day.getFullYear()}
          </span>
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-72">
          <Calendar
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{
              day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
              day_button: 'mx-auto',
              month_grid: 'w-full',
            }}
            defaultMonth={day}
            disabled={[{ before: today }, ...closed]}
            mode="single"
            onSelect={pick}
            required
            selected={day}
            startMonth={today}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

type TimeFieldProps = {
  busy: string[];
  time: string | null;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onChange: (time: string) => void;
};

const TimeField = ({ busy, time, triggerRef, onChange }: TimeFieldProps) => (
  <Field className="min-w-0">
    <FieldLabel>Starts at</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? '')} value={time}>
      <SelectTrigger className="min-w-0 tabular-nums" ref={triggerRef}>
        <SelectValue placeholder="Pick a time" />
      </SelectTrigger>
      <SelectPopup>
        {times.map((name) => (
          <SelectItem
            className="tabular-nums"
            disabled={busy.includes(name)}
            key={name}
            label={name}
            value={name}
          >
            <span className="flex items-center justify-between gap-2">
              {name}
              {busy.includes(name) && <span className="text-xs">Busy</span>}
            </span>
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

export function DatePicker9() {
  const timeRef = useRef<HTMLButtonElement>(null);
  const [day, setDay] = useState(new Date(2026, 11, 17));
  const [time, setTime] = useState('10:00');
  const busy = busyOn.at(day.getDay()) ?? [];
  // A time that is gone on the new day leaves the field empty. The old day brings it back.
  const start = times.includes(time) && !busy.includes(time) ? time : null;
  // Without a time nothing is booked. The focus goes to the field that is still empty.
  const book = () => start === null && timeRef.current?.focus({ focusVisible: true });

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="flex items-center gap-3">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(9)]">
          <AvatarFallback className="bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
            ML
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="font-medium text-sm leading-5">Call with Michael Lever</p>
          <p className="text-muted-foreground text-xs leading-4">Service desk, 30 minutes</p>
        </div>
      </CardHeader>
      <CardPanel className="grid grid-cols-2 gap-x-3 gap-y-4 @max-sm:grid-cols-1">
        <DayField day={day} onChange={setDay} />
        <TimeField busy={busy} onChange={setTime} time={start} triggerRef={timeRef} />
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <CardDescription
          aria-live="polite"
          className="tabular-nums @max-sm:basis-full @max-sm:py-1"
        >
          {weekdayFormat.format(day)} {dayFormat.format(day)}
          {start ? `, ${start} – ${halfAfter(start)}` : ', pick a time'}
        </CardDescription>
        <Button className="@max-sm:flex-1" onClick={book}>
          Book the call
        </Button>
      </CardFooter>
    </Card>
  );
}
