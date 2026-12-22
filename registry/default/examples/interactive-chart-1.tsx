'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { type BrushRange, type BrushXChange, brushX } from '@tanstack/charts/interaction/brush';
import { controlledSignal } from '@tanstack/charts/interaction/signal';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';

const load = [
  31, 28, 26, 25, 27, 34, 48, 61, 74, 82, 79, 71, 68, 77, 85, 88, 80, 69, 57, 49, 44, 40, 36, 33,
].map((share, hour) => ({ hour, share }));
const hours = load.map(({ hour }) => hour);

const chartOf = (
  range: BrushRange<number>,
  onChange: (next: BrushRange<number>, context: { reason: BrushXChange<number> }) => void
) =>
  defineChart({
    marks: [lineY(load, { x: 'hour', y: 'share' })],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 23]),
        axis: { ticks: { values: [0, 6, 12, 18, 23], format: (hour) => `${hour}:00` } },
      },
      y: {
        scale: scaleLinear().domain([0, 100]),
        grid: true,
        axis: { ticks: { count: 4, format: (share) => `${share}%` } },
      },
    },
    controls: [
      brushX({
        range: controlledSignal<BrushRange<number>, BrushXChange<number>>(range, onChange),
        values: hours,
        format: (hour) => `${hour}:00`,
        ariaLabel: 'Hours to look at',
        startAriaLabel: 'From',
        endAriaLabel: 'To',
      }),
    ],
  });

export function InteractiveChart1() {
  const [range, setRange] = useState<BrushRange<number>>({ start: 8, end: 17 });
  const definition = useMemo(() => chartOf(range, (next) => setRange(next)), [range]);
  const picked = load.filter(({ hour }) => hour >= range.start && hour <= range.end);
  const average = Math.round(picked.reduce((sum, { share }) => sum + share, 0) / picked.length);

  return (
    <div className="grid w-full gap-3">
      <p aria-live="polite" className="text-sm tabular-nums">
        <span className="font-medium">{average}%</span>{' '}
        <span className="text-muted-foreground">
          on average from {range.start}:00 to {range.end}:00
        </span>
      </p>
      <Chart ariaLabel="Load of a server by hour" definition={definition} height={240} />
    </div>
  );
}
