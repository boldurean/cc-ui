'use client';

import { labelDayButton } from '@daypicker/react';
import { cn } from 'cn';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const today = new Date(2026, 11, 15);

const december = (...days: number[]) => days.map((day) => new Date(2026, 11, day));
const january = (...days: number[]) => days.map((day) => new Date(2027, 0, day));

const shifts = [
  {
    id: 'early',
    name: 'Early',
    time: '6:00 – 14:00',
    days: [...december(1, 2, 3, 4, 22, 23, 24), ...january(4, 5, 6, 7)],
    badge: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    tint: 'not-data-selected:*:bg-ember-400/12 not-data-selected:*:text-ember-700 dark:not-data-selected:*:bg-ember-300/16 dark:not-data-selected:*:text-ember-300',
  },
  {
    id: 'late',
    name: 'Late',
    time: '14:00 – 22:00',
    days: [...december(7, 8, 9, 10, 11, 28, 29, 30), ...january(11, 12, 13, 14, 15)],
    badge: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    tint: 'not-data-selected:*:bg-jade-500/12 not-data-selected:*:text-jade-700 dark:not-data-selected:*:bg-jade-400/16 dark:not-data-selected:*:text-jade-300',
  },
  {
    id: 'night',
    name: 'Night',
    time: '22:00 – 6:00',
    days: [...december(14, 15, 16, 17), ...january(18, 19, 20, 21)],
    badge: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    tint: 'not-data-selected:*:bg-iris-500/12 not-data-selected:*:text-iris-700 dark:not-data-selected:*:bg-iris-400/16 dark:not-data-selected:*:text-iris-300',
  },
];

const shiftDays = Object.fromEntries(shifts.map(({ id, days }) => [id, days]));
const tints = Object.fromEntries(shifts.map(({ id, tint }) => [id, `${tint} *:font-medium`]));

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const shiftOn = (date: Date) => {
  const shift = shifts.find(({ days }) => days.some((day) => day.getTime() === date.getTime()));
  return shift ? `${shift.name.toLowerCase()} shift` : 'day off';
};

const countIn = (month: Date, days: Date[]) =>
  days.filter((day) => day.getMonth() === month.getMonth()).length;

const Legend = ({ month }: { month: Date }) => (
  <dl className="flex w-full justify-between gap-2">
    {shifts.map(({ id, name, time, days, badge }) => (
      <div className="flex items-center gap-2.5 @max-sm:flex-col @max-sm:items-start" key={id}>
        <dt className="order-last">
          <span className="block font-medium text-sm leading-5">{name}</span>
          <span className="block text-muted-foreground text-xs leading-4">{time}</span>
        </dt>
        <dd
          className={cn(
            'grid size-7 place-items-center rounded-md font-medium text-sm tabular-nums',
            badge
          )}
        >
          {countIn(month, days)}
          <span className="sr-only"> shifts</span>
        </dd>
      </div>
    ))}
  </dl>
);

export function Calendar12() {
  const [month, setMonth] = useState(today);
  const [day, setDay] = useState<Date>();
  const turnTo = (next: Date) => {
    setMonth(next);
    setDay(undefined);
  };
  const total = shifts.reduce((sum, { days }) => sum + countIn(month, days), 0);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2.5 px-4 py-0">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
          <AvatarFallback className="bg-iris-500/12 text-[.625rem] text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
            ML
          </AvatarFallback>
        </Avatar>
        <FrameTitle className="shrink-0">Michael Lever</FrameTitle>
        <p aria-live="polite" className="flex-1 text-end text-muted-foreground text-sm">
          {day && `${dayFormat.format(day)}, ${shiftOn(day)}`}
          {!day && <span className="@max-sm:hidden">Service desk, </span>}
          {!day && `${total} shifts`}
        </p>
      </FrameHeader>
      <FramePanel className="p-3 @max-sm:p-2">
        <Calendar
          className="w-full [--cell-size:--spacing(8.5)]"
          classNames={{
            day: 'h-[calc(var(--cell-size)+--spacing(1))] p-0.5',
            day_button: 'w-full',
            month_grid: 'w-full',
          }}
          endMonth={new Date(2027, 0)}
          labels={{
            labelDayButton: (date, ...rest) => `${labelDayButton(date, ...rest)}, ${shiftOn(date)}`,
          }}
          mode="single"
          modifiers={shiftDays}
          modifiersClassNames={tints}
          month={month}
          onMonthChange={turnTo}
          onSelect={setDay}
          selected={day}
          startMonth={today}
          today={today}
          weekStartsOn={1}
        />
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <Legend month={month} />
      </FrameFooter>
    </Frame>
  );
}
