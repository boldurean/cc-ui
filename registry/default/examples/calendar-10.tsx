'use client';

import type { DateRange } from '@daypicker/react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

type Period = { from: Date; to: Date };

const today = new Date(2026, 11, 15);
const daysAgo = (days: number) => new Date(2026, 11, 15 - days);

const shortcuts = [
  { name: 'Today', from: today, to: today },
  { name: 'Last 7 days', from: daysAgo(6), to: today },
  { name: 'Last 30 days', from: daysAgo(29), to: today },
  { name: 'This month', from: new Date(2026, 11, 1), to: today },
  { name: 'Last month', from: new Date(2026, 10, 1), to: new Date(2026, 10, 30) },
  { name: 'This year', from: new Date(2026, 0, 1), to: today },
];

// Orders on a day of the week, Sunday first.
const ordersOn = [0, 9, 8, 7, 8, 5, 1];

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const isSameDay = (one: Date, other: Date) => one.getTime() === other.getTime();

// Rounded, because a day is an hour shorter or longer when the clocks change.
const lengthOf = ({ from, to }: Period) =>
  Math.round((to.getTime() - from.getTime()) / 86_400_000) + 1;

const ordersIn = (period: Period) =>
  Array.from(
    { length: lengthOf(period) },
    (_, day) => ordersOn.at((period.from.getDay() + day) % 7) ?? 0
  ).reduce((sum, orders) => sum + orders, 0);

const nameOf = ({ from, to }: Period) => {
  if (isSameDay(from, to)) return dayFormat.format(from);
  const isOneMonth = from.getMonth() === to.getMonth() && from.getFullYear() === to.getFullYear();
  return `${isOneMonth ? from.getDate() : dayFormat.format(from)} – ${dayFormat.format(to)}`;
};

const plural = (count: number, word: string) =>
  `${count.toLocaleString('en')} ${word}${count === 1 ? '' : 's'}`;

type ShortcutsProps = { period: Period; onPick: (period: Period) => void };

const Shortcuts = ({ period, onPick }: ShortcutsProps) => (
  <ul
    aria-label="Shortcuts"
    className="flex w-33 shrink-0 flex-col gap-1 border-e p-2 @max-[26rem]:grid @max-[26rem]:w-full @max-[26rem]:grid-cols-2 @max-[26rem]:border-e-0 @max-[26rem]:border-b"
  >
    {shortcuts.map(({ name, from, to }) => (
      <li key={name}>
        <Button
          aria-pressed={isSameDay(period.from, from) && isSameDay(period.to, to)}
          className="w-full justify-start px-2.5 font-normal aria-pressed:bg-accent aria-pressed:font-medium"
          onClick={() => onPick({ from, to })}
          variant="ghost"
        >
          {name}
        </Button>
      </li>
    ))}
  </ul>
);

export function Calendar10() {
  const [range, setRange] = useState<DateRange>({ from: daysAgo(6), to: today });
  const [month, setMonth] = useState(today);
  const { from = today, to = from } = range;
  const period = { from, to };
  const pick = (next: Period) => {
    setRange(next);
    setMonth(next.to);
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle className="shrink-0">Orders placed</FrameTitle>
        <p aria-live="polite" className="text-end text-muted-foreground text-sm">
          {nameOf(period)}
        </p>
      </FrameHeader>
      <FramePanel className="flex p-0 @max-[26rem]:flex-col">
        <Shortcuts onPick={pick} period={period} />
        <Calendar
          className="w-full p-3 [--cell-size:--spacing(8.5)] @max-[26rem]:p-2"
          classNames={{
            day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
            day_button: 'w-full',
            month_grid: 'w-full',
          }}
          disabled={{ after: today }}
          endMonth={today}
          mode="range"
          month={month}
          onMonthChange={setMonth}
          onSelect={setRange}
          required
          resetOnSelect
          selected={range}
          today={today}
          weekStartsOn={1}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {plural(ordersIn(period), 'order')} in {plural(lengthOf(period), 'day')}
        </p>
        <Button variant="outline">Show orders</Button>
      </FrameFooter>
    </Frame>
  );
}
