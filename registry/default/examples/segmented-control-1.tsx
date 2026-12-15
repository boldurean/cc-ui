'use client';

import { useState } from 'react';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const periods = {
  day: {
    name: 'Day',
    during: 'orders today',
    change: '3 more than yesterday',
    bars: [
      { label: '7:00', count: 3 },
      { label: '7:30', count: 4 },
      { label: '8:00', count: 6 },
      { label: '8:30', count: 8 },
      { label: '9:00', count: 7 },
      { label: '9:30', count: 6 },
      { label: 'Now', count: 5 },
    ],
  },
  week: {
    name: 'Week',
    during: 'orders in the last 7 days',
    change: '18 more than the week before',
    bars: [
      { label: 'Wed', count: 31 },
      { label: 'Thu', count: 28 },
      { label: 'Fri', count: 34 },
      { label: 'Sat', count: 12 },
      { label: 'Sun', count: 6 },
      { label: 'Mon', count: 36 },
      { label: 'Today', count: 39 },
    ],
  },
  month: {
    name: 'Month',
    during: 'orders in the last 4 weeks',
    change: '24 more than the 4 weeks before',
    bars: [
      { label: '18 Nov', count: 161 },
      { label: '25 Nov', count: 175 },
      { label: '2 Dec', count: 168 },
      { label: '9 Dec', count: 186 },
    ],
  },
};

type Period = keyof typeof periods;
type BarProps = { label: string; count: number; share: number; last: boolean };

const Bar = ({ label, count, share, last }: BarProps) => (
  <li className="min-w-0 flex-1">
    <div aria-hidden="true" className="flex h-15.5 items-end">
      <span
        className={`w-full rounded-sm ${last ? 'bg-primary' : 'bg-foreground/10'}`}
        style={{ height: `${share * 100}%` }}
      />
    </div>
    <p
      className={`-mx-1 mt-2 whitespace-nowrap text-center text-xs leading-4 ${last ? 'font-medium' : 'text-muted-foreground'}`}
    >
      {label}
      <span className="sr-only">, {count} orders</span>
    </p>
  </li>
);

export function SegmentedControl1() {
  const [period, setPeriod] = useState<Period>('week');
  const { during, change, bars } = periods[period];
  const orders = bars.reduce((sum, { count }) => sum + count, 0);
  const tallest = Math.max(...bars.map(({ count }) => count));

  return (
    <Card className="w-full max-w-82">
      <CardPanel className="flex flex-col gap-4">
        <SegmentedControl
          aria-label="Period"
          className="w-full"
          render={
            <RadioGroupPrimitive
              onValueChange={(value) => setPeriod(value as Period)}
              value={period}
            />
          }
        >
          {Object.entries(periods).map(([id, { name }]) => (
            <SegmentedControlItem
              className="flex-1"
              key={id}
              render={<RadioPrimitive.Root value={id} />}
            >
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <div aria-live="polite" className="text-muted-foreground text-sm">
          <p className="flex items-baseline gap-2">
            <span className="font-bold text-4xl text-foreground tabular-nums">{orders}</span>
            {during}
          </p>
          <p className="mt-1">{change}</p>
        </div>
        <ul aria-label="Orders over time" className="flex gap-1.5">
          {bars.map(({ label, count }) => (
            <Bar
              count={count}
              key={label}
              label={label}
              last={label === bars.at(-1)?.label}
              share={count / tallest}
            />
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
