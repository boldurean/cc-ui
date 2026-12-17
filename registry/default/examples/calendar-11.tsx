'use client';

import { DayButton, type DayButtonProps, labelDayButton } from '@daypicker/react';
import { cn } from 'cn';
import { useState } from 'react';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';

const today = new Date(2026, 11, 15);
const holidays = [new Date(2026, 11, 25), new Date(2027, 0, 1)];
const benches = 24;

// Benches in use, from the first of the month on.
const december = [
  14, 18, 12, 22, 0, 0, 24, 17, 13, 11, 22, 0, 0, 19, 16, 13, 18, 24, 0, 0, 20, 12, 9, 4, 0, 0, 0,
  6, 5, 2, 0,
];
const january = [0, 0, 0, 3, 8, 6, 2, 0, 0, 0, 5, 1];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const isWeekend = (date: Date) => date.getDay() % 6 === 0;
const usedOn = (date: Date) =>
  (date.getMonth() === 11 ? december : january).at(date.getDate() - 1) ?? 0;

const freeText = (date: Date) => {
  const free = benches - usedOn(date);
  return free === 0 ? 'No bench free' : `${free} of ${benches} benches free`;
};

const BenchDay = ({ children, ...props }: DayButtonProps) => {
  const used = usedOn(props.day.date);

  return (
    <DayButton {...props}>
      {children}
      {!props.modifiers.disabled && (
        <span
          aria-hidden="true"
          className="h-1 w-7 overflow-hidden rounded-full bg-foreground/10 in-data-selected:bg-primary-foreground/32"
        >
          <span
            className={cn(
              'block h-full in-data-selected:bg-primary-foreground',
              used === benches ? 'bg-foreground' : 'bg-foreground/48'
            )}
            style={{ width: `${(used / benches) * 100}%` }}
          />
        </span>
      )}
    </DayButton>
  );
};

export function Calendar11() {
  const [day, setDay] = useState(new Date(2026, 11, 17));

  return (
    <Card className="@container w-full max-w-md">
      <CardPanel className="p-5 @max-sm:p-3">
        <Calendar
          className="w-full [--cell-size:min(--spacing(8.5),calc((100cqw-2rem)/7))]"
          classNames={{
            day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5 sm:h-12',
            day_button: 'mx-auto flex-col text-sm sm:size-11 sm:gap-1',
            month_grid: 'w-full',
            today: '*:after:bottom-0.5 sm:*:after:bottom-1',
          }}
          components={{ DayButton: BenchDay }}
          defaultMonth={day}
          disabled={[{ before: new Date(2026, 11, 1) }, isWeekend, ...holidays]}
          endMonth={new Date(2027, 0)}
          labels={{
            labelDayButton: (date, ...rest) =>
              `${labelDayButton(date, ...rest)}, ${freeText(date)}`,
          }}
          mode="single"
          onSelect={setDay}
          required
          selected={day}
          startMonth={today}
          today={today}
          weekStartsOn={1}
        />
      </CardPanel>
      <CardFooter
        aria-live="polite"
        className="min-h-14 flex-wrap justify-between gap-x-4 gap-y-0 px-5 text-sm"
      >
        <span className="text-muted-foreground">
          Dublin build room, {weekdayFormat.format(day)} {dayFormat.format(day)}
        </span>
        <span className="font-medium">{freeText(day)}</span>
      </CardFooter>
    </Card>
  );
}
