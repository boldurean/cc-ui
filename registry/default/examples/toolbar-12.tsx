'use client';

import { cn } from 'cn';
import { DownloadIcon } from 'lucide-react';
import { type PointerEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { TogglePrimitive } from '@/registry/default/ui/toggle';
import { ToggleGroupPrimitive } from '@/registry/default/ui/toggle-group';
import { Toolbar, ToolbarButton } from '@/registry/default/ui/toolbar';

// The power of the last 90 days in kW, one number a day. The last one is today.
const powerPerDay = [
  36, 37, 29, 28, 35, 37, 36, 37, 36, 29, 28, 36, 37, 38, 37, 38, 30, 29, 36, 38, 39, 38, 37, 30,
  29, 37, 38, 39, 40, 38, 31, 30, 37, 39, 40, 39, 38, 31, 30, 38, 39, 41, 40, 39, 31, 30, 38, 40,
  41, 40, 39, 32, 31, 39, 40, 41, 40, 39, 32, 31, 38, 39, 41, 40, 39, 33, 32, 40, 42, 41, 43, 42,
  34, 33, 41, 43, 44, 45, 47, 36, 35, 43, 45, 46, 45, 44, 36, 35, 45, 46,
];

type Day = { date: Date; power: number };

const today = Date.UTC(2026, 11, 15);
const dayLength = 24 * 60 * 60 * 1000;

const days: Day[] = powerPerDay.map((power, index) => ({
  date: new Date(today - (powerPerDay.length - 1 - index) * dayLength),
  power,
}));

// Many bars need narrow gaps.
const gaps = { '7': 'gap-2', '30': 'gap-1 @max-sm:gap-0.5', '90': 'gap-px' };

type Period = keyof typeof gaps;
const periodNames = ['7', '30', '90'] as const;

const daysOf = (period: Period) => days.slice(-Number(period));
const averageOf = (shown: Day[]) =>
  Math.round(shown.reduce((sum, { power }) => sum + power, 0) / shown.length);

const strongestOf = (shown: Day[]) => {
  const most = Math.max(...shown.map(({ power }) => power));
  return shown.findIndex(({ power }) => power === most);
};

const wordOf = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString('en', { ...options, timeZone: 'UTC' });
const dateOf = ({ date }: Day) => `${date.getUTCDate()} ${wordOf(date, { month: 'long' })}`;
const longDateOf = (day: Day) => `${wordOf(day.date, { weekday: 'short' })} ${dateOf(day)}`;

type ToolsProps = { period: Period; onPeriod: (period: Period) => void };

// One period is always on, so a second press on it changes nothing.
const PeriodTools = ({ period, onPeriod }: ToolsProps) => (
  <SegmentedControl
    aria-label="Period"
    className="self-center"
    render={
      <ToggleGroupPrimitive
        onValueChange={(next) => onPeriod(periodNames.find((one) => next.includes(one)) ?? period)}
        value={[period]}
      />
    }
    size="sm"
  >
    {periodNames.map((one) => (
      <ToolbarButton
        className="min-w-18 @max-sm:min-w-0"
        key={one}
        render={<SegmentedControlItem render={<TogglePrimitive value={one} />} />}
      >
        <span>
          {one}
          <span className="@max-sm:sr-only"> days</span>
        </span>
      </ToolbarButton>
    ))}
  </SegmentedControl>
);

const PickedDay = ({ day, place }: { day: Day; place: number }) => (
  <p
    aria-hidden="true"
    className="absolute top-0 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-xs leading-4 shadow-md/5"
    style={{ left: `clamp(5rem, ${place * 100}%, 100% - 5rem)` }}
  >
    {longDateOf(day)}
    <span className="ms-1.5 font-semibold tabular-nums">{day.power} kW</span>
  </p>
);

// The top of the chart, a little above the highest day.
const chartTop = 48;

type BarsProps = { period: Period; shown: Day[]; picked: number };

const Bars = ({ period, shown, picked }: BarsProps) => (
  <div
    aria-hidden="true"
    className={cn(
      'flex h-36 items-end rounded-sm outline-offset-4 peer-focus-visible:outline-2 peer-focus-visible:outline-ring',
      gaps[period]
    )}
  >
    {shown.map(({ date, power }, index) => (
      <span
        className={cn(
          'flex-1 rounded-[3px]',
          index === picked ? 'bg-primary' : 'bg-primary/16 dark:bg-primary/32'
        )}
        key={date.getTime()}
        style={{ height: `${(power / chartTop) * 100}%` }}
      />
    ))}
  </div>
);

type ChartProps = BarsProps & { onPick: (index: number) => void };

// The bars are one slider: point at a day, drag, or use the arrow keys.
const Chart = ({ onPick, ...bars }: ChartProps) => {
  const { shown, picked } = bars;
  const day = shown.at(picked);

  const point = ({ clientX, currentTarget }: PointerEvent) => {
    const { left, width } = currentTarget.getBoundingClientRect();
    const index = Math.floor(((clientX - left) / width) * shown.length);
    onPick(Math.min(shown.length - 1, Math.max(0, index)));
  };

  return (
    <div className="relative touch-pan-y pt-8" onPointerDown={point} onPointerMove={point}>
      {day && <PickedDay day={day} place={(picked + 0.5) / shown.length} />}
      <input
        aria-label="Day"
        aria-valuetext={day && `${longDateOf(day)}, ${day.power} kW`}
        className="peer pointer-events-none absolute inset-0 size-full opacity-0"
        max={shown.length - 1}
        min={0}
        onChange={({ target }) => onPick(Number(target.value))}
        type="range"
        value={picked}
      />
      <Bars {...bars} />
    </div>
  );
};

export function Toolbar12() {
  const [period, setPeriod] = useState<Period>('30');
  const [picked, setPicked] = useState(strongestOf(daysOf('30')));
  const shown = daysOf(period);
  const first = shown.at(0);

  const change = (next: Period) => {
    setPeriod(next);
    setPicked(strongestOf(daysOf(next)));
  };

  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <div className="flex flex-col gap-5 p-3 @max-sm:p-2">
        <Toolbar aria-label="Power" className="bg-muted/72">
          <PeriodTools onPeriod={change} period={period} />
          <ToolbarButton className="ms-auto" render={<Button variant="ghost" />}>
            <DownloadIcon aria-hidden="true" className="@max-sm:hidden" />
            Export
          </ToolbarButton>
        </Toolbar>
        <div className="px-2">
          <p className="text-muted-foreground text-xs leading-4">Power, Hall 1</p>
          <p
            aria-live="polite"
            className="mt-0.5 font-semibold text-xl leading-7 tracking-tight tabular-nums"
          >
            {averageOf(shown)} kW on average
          </p>
        </div>
        <div className="flex flex-col gap-2 px-2 pb-2">
          <Chart onPick={setPicked} period={period} picked={picked} shown={shown} />
          <p className="flex justify-between text-muted-foreground text-xs leading-4">
            <span>{first && dateOf(first)}</span>
            <span>Today</span>
          </p>
        </div>
      </div>
    </div>
  );
}
