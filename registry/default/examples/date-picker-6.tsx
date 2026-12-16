'use client';

import type { DateRange } from '@daypicker/react';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

type Period = { from: Date; to: Date };

const today = new Date(2026, 11, 15);
const firstDay = new Date(2026, 0, 1);
const thisMonth = { from: new Date(2026, 11, 1), to: today };

const shortcuts = [
  { name: 'Today', from: today, to: today },
  { name: 'Last 7 days', from: new Date(2026, 11, 9), to: today },
  { name: 'This month', ...thisMonth },
  { name: 'Last month', from: new Date(2026, 10, 1), to: new Date(2026, 10, 30) },
  { name: 'This year', from: firstDay, to: today },
];

// Orders and spend on a day of the week, Sunday first.
const ordersOn = [0, 5, 4, 4, 3, 3, 0];
const sites = [
  { name: 'Dublin', spentOn: [0, 2700, 2700, 2200, 1700, 1500, 0] },
  { name: 'Leeds', spentOn: [0, 1800, 1700, 1400, 1200, 1000, 0] },
  { name: 'Bristol', spentOn: [0, 1300, 1200, 1100, 900, 800, 0] },
  { name: 'Cork', spentOn: [0, 700, 800, 500, 400, 400, 0] },
];
const mostBars = 12;

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const isSameDay = (one: Date, other: Date) => one.getTime() === other.getTime();

const nameOf = ({ from, to }: Period) => {
  const end = `${dayFormat.format(to)} ${to.getFullYear()}`;
  if (isSameDay(from, to)) return end;
  return `${from.getMonth() === to.getMonth() ? from.getDate() : dayFormat.format(from)} – ${end}`;
};

// Rounded, because a day is an hour shorter or longer when the clocks change.
const daysIn = ({ from, to }: Period) =>
  Array.from(
    { length: Math.round((to.getTime() - from.getTime()) / 86_400_000) + 1 },
    (_, day) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + day)
  );

const sumOver = (days: Date[], perWeekday: number[]) =>
  days.reduce((sum, day) => sum + (perWeekday.at(day.getDay()) ?? 0), 0);

const spentIn = (days: Date[]) =>
  sites.reduce((sum, { spentOn }) => sum + sumOver(days, spentOn), 0);

// One bar for each working day. A long stretch puts a few days into each bar.
const barsIn = (days: Date[]) => {
  const open = days.filter((day) => day.getDay() % 6 !== 0);
  const size = Math.ceil(open.length / mostBars);
  return open.flatMap((day, at) =>
    at % size === 0 ? [{ id: day.getTime(), spent: spentIn(open.slice(at, at + size)) }] : []
  );
};

type ShortcutsProps = { period: Period; onPick: (period: Period) => void };

const Shortcuts = ({ period, onPick }: ShortcutsProps) => (
  <ul
    aria-label="Shortcuts"
    className="flex w-33 shrink-0 flex-col gap-1 border-e p-2 max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:border-e-0 max-sm:border-t"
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

const PeriodPicker = ({ period, onPick }: ShortcutsProps) => {
  const [open, setOpen] = useState(false);
  // The first day waits here for the last one. Closing without a last day keeps the old period.
  const [start, setStart] = useState<Date>();
  const toggle = (next: boolean) => {
    setOpen(next);
    setStart(undefined);
  };
  const take = (next: Period) => {
    onPick(next);
    toggle(false);
  };
  const pick = ({ from, to }: DateRange) => (from && to ? take({ from, to }) : setStart(from));

  return (
    <Popover onOpenChange={toggle} open={open}>
      <PopoverTrigger
        render={
          <Button
            className="font-normal *:data-[slot=button-label]:min-w-0 @max-md:w-full"
            variant="outline"
          />
        }
      >
        <CalendarIcon aria-hidden="true" />
        <span className="sr-only">Period: </span>
        <span className="truncate">
          {start ? `From ${dayFormat.format(start)} ${start.getFullYear()}` : nameOf(period)}
        </span>
      </PopoverTrigger>
      <PopoverPopup align="end" className="w-72 sm:w-109">
        <div className="-m-2 flex max-sm:flex-col-reverse">
          <Shortcuts onPick={take} period={period} />
          <Calendar
            className="w-full p-3 [--cell-size:--spacing(8.5)] max-sm:p-2"
            classNames={{
              day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
              day_button: 'w-full',
              month_grid: 'w-full',
            }}
            defaultMonth={period.to}
            disabled={[{ before: firstDay }, { after: today }]}
            endMonth={today}
            mode="range"
            onSelect={pick}
            required
            resetOnSelect
            selected={start ? { from: start } : period}
            startMonth={firstDay}
            today={today}
            weekStartsOn={1}
          />
        </div>
      </PopoverPopup>
    </Popover>
  );
};

const Figures = ({ days }: { days: Date[] }) => (
  <dl aria-live="polite" className="flex flex-col tabular-nums">
    <div className="pb-3">
      <dt className="text-muted-foreground text-xs leading-4">Orders</dt>
      <dd className="font-semibold text-2xl">{sumOver(days, ordersOn).toLocaleString('en')}</dd>
    </div>
    <div className="pb-4">
      <dt className="text-muted-foreground text-xs leading-4">Spend</dt>
      <dd className="font-semibold text-2xl">{euros(spentIn(days))}</dd>
    </div>
    {sites.map(({ name, spentOn }) => (
      <div className="flex justify-between gap-4 border-t py-2 text-sm last:pb-0" key={name}>
        <dt className="text-muted-foreground">{name}</dt>
        <dd>{euros(sumOver(days, spentOn))}</dd>
      </div>
    ))}
  </dl>
);

const SpendBars = ({ days, period }: { days: Date[]; period: Period }) => {
  const bars = barsIn(days);
  const highest = Math.max(1, ...bars.map(({ spent }) => spent));

  return (
    <div className="flex min-h-44 flex-col gap-2">
      <p className="text-muted-foreground text-xs leading-4">Spend over time</p>
      <div aria-hidden="true" className="relative flex-1 border-b">
        <div className="absolute inset-0 flex items-end gap-[3%]">
          {bars.map(({ id, spent }) => (
            <span
              className="max-w-10 flex-1 rounded-t-sm bg-primary"
              key={id}
              style={{ height: `${(spent / highest) * 100}%` }}
            />
          ))}
        </div>
      </div>
      <p className="flex justify-between gap-4 text-muted-foreground text-xs leading-4">
        <span>{dayFormat.format(period.from)}</span>
        {!isSameDay(period.from, period.to) && <span>{dayFormat.format(period.to)}</span>}
      </p>
    </div>
  );
};

export function DatePicker6() {
  const [period, setPeriod] = useState<Period>(thisMonth);
  const days = daysIn(period);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="min-h-12 flex-row items-center justify-between gap-2 py-2 ps-4 pe-2 @max-md:flex-col @max-md:items-start @max-md:px-3">
        <FrameTitle className="@max-md:px-1">Orders report</FrameTitle>
        <PeriodPicker onPick={setPeriod} period={period} />
      </FrameHeader>
      <FramePanel className="grid grid-cols-[10.5rem_1fr] gap-8 @max-md:grid-cols-1 @max-md:gap-6">
        <Figures days={days} />
        <SpendBars days={days} period={period} />
      </FramePanel>
    </Frame>
  );
}
