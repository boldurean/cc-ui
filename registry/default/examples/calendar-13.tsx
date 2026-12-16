'use client';

import type { DateRange } from '@daypicker/react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';

const perNight = 90;

// Days when the room is taken.
const taken = [
  { from: new Date(2027, 0, 12), to: new Date(2027, 0, 14) },
  { from: new Date(2027, 1, 18), to: new Date(2027, 1, 19) },
];

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

// Rounded, because a day is an hour shorter or longer when the clocks change.
const nightsIn = ({ from, to }: DateRange) =>
  from && to ? Math.round((to.getTime() - from.getTime()) / 86_400_000) : 0;

const takenNote = `The room is taken ${taken
  .map(({ from, to }) => `${from.getDate()} – ${dayFormat.format(to)}`)
  .join(' and ')}`;

const stayText = ({ from, to }: DateRange) => {
  if (!from) return 'pick the first day';
  if (!to) return `from ${dayFormat.format(from)}, pick the last day`;
  const nights = nightsIn({ from, to });
  const start = from.getMonth() === to.getMonth() ? from.getDate() : dayFormat.format(from);
  return `${start} – ${dayFormat.format(to)}, ${nights} ${nights === 1 ? 'night' : 'nights'}`;
};

export function Calendar13() {
  const [stay, setStay] = useState<DateRange>({
    from: new Date(2027, 0, 28),
    to: new Date(2027, 1, 2),
  });
  const nights = nightsIn(stay);

  return (
    <Card className="@container w-full max-w-2xl">
      <CardPanel className="p-5 @max-xl:p-3">
        <Calendar
          className="w-full [--cell-size:--spacing(8.5)]"
          classNames={{
            day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
            day_button: 'w-full',
            month_grid: 'w-full',
            months: 'gap-6 @max-xl:flex-col',
          }}
          defaultMonth={new Date(2027, 0)}
          disabled={taken}
          endMonth={new Date(2027, 3)}
          excludeDisabled
          min={1}
          mode="range"
          numberOfMonths={2}
          onSelect={setStay}
          required
          resetOnSelect
          selected={stay}
          showOutsideDays={false}
          startMonth={new Date(2027, 0)}
          today={new Date(2026, 11, 15)}
          weekStartsOn={1}
        />
        <p className="pt-3 text-center text-muted-foreground text-sm">{takenNote}</p>
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <CardDescription aria-live="polite" className="@max-sm:basis-full @max-sm:py-1">
          Rack build in Cork, {stayText(stay)}
        </CardDescription>
        <p className="px-2 font-medium text-sm tabular-nums">
          €{(nights * perNight).toLocaleString('en')}
        </p>
        <Button className="@max-sm:flex-1" disabled={nights === 0}>
          Book the room
        </Button>
      </CardFooter>
    </Card>
  );
}
