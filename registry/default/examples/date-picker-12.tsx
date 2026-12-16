'use client';

import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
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
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

type Stay = { from: Date; to: Date };

const perNight = 90;
const today = new Date(2026, 11, 15);

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const addDays = (day: Date, days: number) =>
  new Date(day.getFullYear(), day.getMonth(), day.getDate() + days);

// Rounded, because a day is an hour shorter or longer when the clocks change.
const nightsIn = ({ from, to }: Stay) => Math.round((to.getTime() - from.getTime()) / 86_400_000);

type StayFieldProps = {
  id: string;
  label: string;
  day: Date;
  firstDay: Date;
  stay: Stay;
  onPick: (day: Date) => void;
};

const StayField = ({ id, label, day, firstDay, stay, onPick }: StayFieldProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onPick(next);
    setOpen(false);
  };

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Label htmlFor={id} id={`${id}-label`}>
        {label}
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby={`${id}-label ${id}`}
          id={id}
          render={
            <Button
              className="w-full justify-start font-normal *:data-[slot=button-label]:min-w-0"
              variant="outline"
            />
          }
        >
          <CalendarIcon aria-hidden="true" />
          <span className="truncate">
            {weekdayFormat.format(day)} {dayFormat.format(day)}
          </span>
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
          <Calendar
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{
              day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
              day_button: 'w-full',
              month_grid: 'w-full',
            }}
            defaultMonth={day}
            disabled={{ before: firstDay }}
            mode="range"
            modifiers={{ start: stay.from }}
            // The first day can't be the last one too. It is off there and still looks picked.
            modifiersClassNames={{
              start: '*:text-primary-foreground! *:no-underline! *:opacity-100!',
            }}
            onSelect={(_range, next) => pick(next)}
            required
            selected={stay}
            startMonth={today}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

const Facts = ({ nights }: { nights: number }) => {
  const facts = [
    { name: 'Nights', value: nights },
    { name: 'One night', value: `€${perNight}` },
    { name: 'Total', value: `€${(nights * perNight).toLocaleString('en')}` },
  ];

  return (
    <dl
      aria-live="polite"
      className="col-span-full grid grid-cols-3 divide-x rounded-xl border text-sm tabular-nums @max-md:grid-cols-1 @max-md:divide-x-0 @max-md:divide-y"
    >
      {facts.map(({ name, value }) => (
        <div
          className="flex items-center justify-between gap-3 px-4 py-2.5 last:font-semibold"
          key={name}
        >
          <dt className="font-normal text-muted-foreground">{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
};

export function DatePicker12() {
  const [stay, setStay] = useState<Stay>({
    from: new Date(2027, 0, 5),
    to: new Date(2027, 0, 8),
  });
  const { from, to } = stay;
  const nights = nightsIn(stay);
  // A start after the end moves the end along, and the stay keeps its nights.
  const arrive = (day: Date) => setStay({ from: day, to: day < to ? to : addDays(day, nights) });

  return (
    <Card className="@container w-full max-w-2xl">
      <CardHeader className="flex items-center gap-3">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(9)]">
          <AvatarFallback className="bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300">
            AK
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="font-medium text-sm leading-5">A room near the Bristol site</p>
          <p className="text-muted-foreground text-xs leading-4">
            For Anton Klymko, field engineer
          </p>
        </div>
      </CardHeader>
      <CardPanel className="grid grid-cols-2 gap-x-6 gap-y-5 @max-lg:grid-cols-1">
        <StayField
          day={from}
          firstDay={addDays(today, 1)}
          id="stay-from"
          label="From"
          onPick={arrive}
          stay={stay}
        />
        <StayField
          day={to}
          firstDay={addDays(from, 1)}
          id="stay-to"
          label="To"
          onPick={(day) => setStay({ from, to: day })}
          stay={stay}
        />
        <Facts nights={nights} />
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <CardDescription aria-live="polite" className="@max-sm:basis-full @max-sm:py-1">
          Free to cancel until {dayFormat.format(addDays(from, -1))}
        </CardDescription>
        <Button className="@max-sm:flex-1">Book the room</Button>
      </CardFooter>
    </Card>
  );
}
