'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const reports = {
  today: {
    label: 'Today',
    note: 'As many as last Tuesday',
    bars: [
      { label: '08:00', onTime: 0, late: 0 },
      { label: '10:00', onTime: 1, late: 0 },
      { label: '12:00', onTime: 0, late: 0 },
      { label: '14:00', onTime: 1, late: 0 },
      { label: '16:00', onTime: 0, late: 0 },
    ],
  },
  week: {
    label: 'Last 7 days',
    note: '3 more than the week before',
    bars: [
      { label: 'Wed', onTime: 3, late: 0 },
      { label: 'Thu', onTime: 2, late: 0 },
      { label: 'Fri', onTime: 3, late: 1 },
      { label: 'Sat', onTime: 0, late: 0 },
      { label: 'Sun', onTime: 0, late: 0 },
      { label: 'Mon', onTime: 2, late: 1 },
      { label: 'Tue', onTime: 2, late: 0 },
    ],
  },
  month: {
    label: 'Last 30 days',
    note: '6 more than the 30 days before',
    bars: [
      { label: '16 Nov', onTime: 9, late: 1 },
      { label: '23 Nov', onTime: 12, late: 0 },
      { label: '30 Nov', onTime: 10, late: 1 },
      { label: '7 Dec', onTime: 12, late: 1 },
      { label: '14 Dec', onTime: 4, late: 1 },
    ],
  },
  quarter: {
    label: 'This quarter',
    note: '9 more than the quarter before',
    bars: [
      { label: 'Oct', onTime: 48, late: 4 },
      { label: 'Nov', onTime: 46, late: 3 },
      { label: 'Dec', onTime: 24, late: 3 },
    ],
  },
};

type Period = keyof typeof reports;
type Bar = (typeof reports)[Period]['bars'][number];

const periods = Object.entries(reports).map(([value, { label }]) => ({ value, label }));

const sumOf = (counts: number[]) => counts.reduce((sum, count) => sum + count, 0);
const steps = (length: number) => Array.from({ length }, (_, step) => step);

// With few parcels each one is a block. With many, the late ones share a block and so do the others.
const blocksOf = ({ onTime, late }: Bar, most: number) =>
  most > 4
    ? [
        { id: 'late', isLate: true, size: late },
        { id: 'on-time', isLate: false, size: onTime },
      ].filter(({ size }) => size > 0)
    : [
        ...steps(late).map((step) => ({ id: `late-${step}`, isLate: true, size: 1 })),
        ...steps(onTime).map((step) => ({ id: `on-time-${step}`, isLate: false, size: 1 })),
      ];

const ParcelBar = ({ bar, most }: { bar: Bar; most: number }) => (
  <li className="flex w-9 flex-col items-center gap-2">
    <span aria-hidden="true" className="flex h-13 w-7 flex-col justify-end">
      <span
        className="flex flex-col gap-[3px]"
        style={{ height: `calc(${(bar.onTime + bar.late) / most} * 52px - 3px)` }}
      >
        {blocksOf(bar, most).map(({ id, isLate, size }) => (
          <span
            className={`min-h-0 rounded-[3px] ${isLate ? 'bg-destructive' : 'bg-foreground/14'}`}
            key={id}
            style={{ flexGrow: size }}
          />
        ))}
      </span>
    </span>
    <span className="whitespace-nowrap text-muted-foreground text-xs leading-4">{bar.label}</span>
    <span className="sr-only">
      {bar.onTime + bar.late} received, {bar.late} late
    </span>
  </li>
);

const PeriodSelect = ({ period, onPick }: { period: Period; onPick: (next: Period) => void }) => (
  <Select
    items={periods}
    onValueChange={(next) => onPick((next ?? period) as Period)}
    value={period}
  >
    <SelectTrigger aria-label="Period" className="w-39" size="sm">
      <SelectValue />
    </SelectTrigger>
    <SelectPopup alignItemWithTrigger={false}>
      {periods.map(({ value, label }) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

export function Select30() {
  const [period, setPeriod] = useState<Period>('week');
  const { bars, note } = reports[period];
  const late = sumOf(bars.map((bar) => bar.late));
  const total = late + sumOf(bars.map(({ onTime }) => onTime));
  const most = Math.max(4, ...bars.map((bar) => bar.onTime + bar.late));

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="@max-sm:block">
        <CardTitle>Parcels, Dublin</CardTitle>
        <CardAction className="@max-sm:mt-4 @max-sm:flex">
          <PeriodSelect onPick={setPeriod} period={period} />
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <div aria-live="polite">
          <p className="font-bold text-4xl tabular-nums leading-10 tracking-tight">{total}</p>
          <p className="text-muted-foreground text-sm leading-5">parcels received</p>
          <Badge className="mt-2.5" variant={late === 0 ? 'success' : 'error'}>
            {late === 0 ? 'All on time' : `${late} of them late`}
          </Badge>
        </div>
        <ul aria-label="Parcels over time" className="flex justify-between">
          {bars.map((bar) => (
            <ParcelBar bar={bar} key={bar.label} most={most} />
          ))}
        </ul>
      </CardPanel>
      <CardFooter className="min-h-11">
        <CardDescription aria-live="polite">{note}</CardDescription>
      </CardFooter>
    </Card>
  );
}
