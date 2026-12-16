'use client';

import { ArrowRightIcon, CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Popover, PopoverClose, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);
const closed = [{ dayOfWeek: [0, 6] }, new Date(2026, 11, 25), new Date(2027, 0, 1)];

// Where Anton is on a day of the week, Sunday first.
const antonOn = [
  'is off',
  'is in Leeds',
  'is in Dublin',
  'is in Dublin',
  'is free too',
  'is free too',
  'is off',
];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const shortFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const nameOf = (day: Date) => `${weekdayFormat.format(day)} ${shortFormat.format(day)}`;

const Change = ({ day, next }: { day: Date; next: Date | undefined }) => (
  <p
    aria-live="polite"
    className="flex h-11 items-center justify-center gap-2 border-b px-3 text-sm"
  >
    <span className="sr-only">From</span>
    <span className={next && 'text-muted-foreground line-through'}>{nameOf(day)}</span>
    <ArrowRightIcon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
    <span className="sr-only">to</span>
    {next ? (
      <span className="font-medium">{nameOf(next)}</span>
    ) : (
      <span className="text-muted-foreground">a new day</span>
    )}
  </p>
);

const AntonLine = ({ day }: { day: Date }) => (
  <p
    aria-live="polite"
    className="flex items-center gap-2 border-t px-4 py-3 text-muted-foreground text-sm"
  >
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
      <AvatarFallback className="bg-citron-400/12 text-[.625rem] text-citron-700 dark:bg-citron-300/16 dark:text-citron-300">
        AK
      </AvatarFallback>
    </Avatar>
    Anton Klymko {antonOn.at(day.getDay())}
  </p>
);

type MoveProps = { day: Date; onMove: (day: Date) => void };

const MovePanel = ({ day, onMove }: MoveProps) => {
  const [next, setNext] = useState<Date>();
  const pick = (picked: Date) => setNext(picked.getTime() === day.getTime() ? undefined : picked);

  return (
    <div className="-m-2">
      <Change day={day} next={next} />
      <Calendar
        className="w-full p-2 [--cell-size:--spacing(8.5)]"
        classNames={{
          day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
          day_button: 'mx-auto',
          month_grid: 'w-full',
        }}
        defaultMonth={day}
        disabled={[{ before: today }, ...closed]}
        mode="single"
        modifiers={{ old: day }}
        modifiersClassNames={{ old: '*:border *:border-foreground/40 *:border-dashed' }}
        onSelect={pick}
        required
        selected={next}
        startMonth={today}
        today={today}
        weekStartsOn={1}
      />
      <AntonLine day={next ?? day} />
      <div className="grid grid-cols-2 gap-2 border-t p-3">
        <PopoverClose render={<Button variant="outline" />}>Keep the day</PopoverClose>
        <Button disabled={next === undefined} onClick={() => onMove(next ?? day)}>
          Move visit
        </Button>
      </div>
    </div>
  );
};

export function DatePicker14() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(today);
  const move = (next: Date) => {
    setDay(next);
    setOpen(false);
  };

  return (
    <Card className="@container w-full max-w-md">
      <CardPanel className="flex items-center gap-3 p-4 @max-sm:flex-wrap">
        <Avatar aria-hidden="true">
          <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
            TC
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm leading-5" id="visit-name">
            Visit to Cork
          </p>
          <p className="text-muted-foreground text-xs leading-4">Tim Collins, a disk to swap</p>
        </div>
        <Popover onOpenChange={setOpen} open={open}>
          <PopoverTrigger
            aria-labelledby="visit-name visit-date"
            id="visit-date"
            render={<Button className="font-normal @max-sm:w-full" variant="outline" />}
          >
            <CalendarIcon aria-hidden="true" />
            {dayFormat.format(day)}
          </PopoverTrigger>
          <PopoverPopup align="end" className="w-78 max-w-[calc(100vw-1rem)]">
            <MovePanel day={day} onMove={move} />
          </PopoverPopup>
        </Popover>
      </CardPanel>
    </Card>
  );
}
