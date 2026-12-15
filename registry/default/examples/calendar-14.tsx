'use client';

import { defaultDateLib, useDayPicker, type WeekNumberProps } from '@daypicker/react';
import { useState } from 'react';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';

type Week = { from: Date; to: Date };

const today = new Date(2026, 11, 15);

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const moveBy = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

// The week a day is in, from Monday to Sunday.
const weekOf = (date: Date): Week => {
  const from = moveBy(date, -((date.getDay() + 6) % 7));
  return { from, to: moveBy(from, 6) };
};

const nameOf = ({ from, to }: Week) => {
  const start = from.getMonth() === to.getMonth() ? from.getDate() : dayFormat.format(from);
  return `${start} – ${dayFormat.format(to)}`;
};

// The number of a week is a button. It picks the Monday, and the calendar takes the whole week.
const WeekButton = ({ week, children, ...props }: WeekNumberProps) => {
  const { select, isSelected } = useDayPicker<{ mode: 'range'; required: true }>();
  const monday = week.days.at(0)?.date;
  if (!monday) return <th {...props}>{children}</th>;

  return (
    <th {...props}>
      <button
        aria-label={`Week ${week.weekNumber}`}
        aria-pressed={isSelected?.(monday) ?? false}
        className="relative h-[calc(var(--cell-size)+--spacing(1))] w-full cursor-pointer bg-muted outline-none hover:text-foreground focus-visible:z-1 focus-visible:ring-2 focus-visible:ring-ring in-[tr:first-child]:rounded-t-lg in-[tr:last-child]:rounded-b-lg aria-pressed:font-semibold aria-pressed:text-primary"
        onClick={(event) => select?.(monday, {}, event)}
        type="button"
      >
        {children}
      </button>
    </th>
  );
};

export function Calendar14() {
  const [week, setWeek] = useState(() => weekOf(today));

  return (
    <Card className="@container w-full max-w-82">
      <CardPanel className="p-3 @max-2xs:p-2">
        <Calendar
          className="w-full [--cell-size:--spacing(7.5)]"
          classNames={{
            day: 'py-0.5',
            day_button: 'w-full',
            month_grid: 'w-full',
            week_number: 'pe-1',
          }}
          components={{ WeekNumber: WeekButton }}
          defaultMonth={today}
          endMonth={new Date(2027, 0)}
          fixedWeeks={false}
          formatters={{ formatWeekNumberHeader: () => 'Wk' }}
          ISOWeek
          mode="range"
          onSelect={(_, day) => setWeek(weekOf(day))}
          required
          selected={week}
          showWeekNumber
          startMonth={today}
          today={today}
        />
      </CardPanel>
      <CardFooter
        aria-live="polite"
        className="min-h-12 flex-wrap justify-between gap-x-4 gap-y-0 px-5 text-sm"
      >
        <span className="font-medium">On call in week {defaultDateLib.getISOWeek(week.from)}</span>
        <span className="text-muted-foreground">{nameOf(week)}</span>
      </CardFooter>
    </Card>
  );
}
