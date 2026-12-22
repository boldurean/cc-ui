'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const speedAt = (step: number, wave: number) =>
  Math.round(420 + Math.sin(step / wave) * 210 + Math.sin(step * 1.9) * 70);

const spans = {
  day: {
    name: 'Day',
    speeds: Array.from({ length: 24 }, (_, hour) => speedAt(hour - 9, 3.6)),
    ticks: [0, 6, 12, 18, 23],
    nameOf: (hour: number) => `${String(hour).padStart(2, '0')}:00`,
  },
  week: {
    name: 'Week',
    speeds: [512, 604, 583, 641, 556, 214, 188],
    ticks: [0, 1, 2, 3, 4, 5, 6],
    nameOf: (day: number) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].at(day) ?? '',
  },
  month: {
    name: 'Month',
    speeds: Array.from({ length: 30 }, (_, day) => speedAt(day, 1.1)),
    ticks: [0, 7, 14, 21, 29],
    nameOf: (day: number) => `Nov ${day + 1}`,
  },
};

type Span = keyof typeof spans;

const chartOf = (span: Span) => {
  const { speeds, ticks, nameOf } = spans[span];
  const line = speeds.map((speed, step) => ({ step, speed }));

  return defineChart({
    marks: [crosshair({ x: true, y: false }), lineY(line, { x: 'step', y: 'speed' })],
    scales: {
      x: {
        scale: scaleLinear().domain([0, speeds.length - 1]),
        axis: { ticks: { values: ticks, format: nameOf } },
      },
      y: { scale: scaleLinear().domain([0, 800]), grid: true, axis: { ticks: { count: 4 } } },
    },
    focus: 'nearest-x',
    tooltip: {
      use: tooltip,
      items: [
        { id: 'time', label: 'Time', text: ({ datum }) => nameOf(datum.step) },
        { id: 'speed', label: 'Speed', text: ({ datum }) => `${datum.speed} Mbit/s` },
      ],
    },
  });
};

export function LineChart7() {
  const [span, setSpan] = useState<Span>('day');
  const { speeds } = spans[span];
  const definition = useMemo(() => chartOf(span), [span]);

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="min-h-12 flex-row flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2">
        <FrameTitle>Internet line, Dublin</FrameTitle>
        <SegmentedControl
          aria-label="Time to look at"
          render={
            <RadioGroupPrimitive onValueChange={(value) => setSpan(value as Span)} value={span} />
          }
          size="sm"
        >
          {Object.entries(spans).map(([id, { name }]) => (
            <SegmentedControlItem key={id} render={<RadioPrimitive.Root value={id} />}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </FrameHeader>
      <FramePanel className="grid gap-4 p-4">
        <p aria-live="polite" className="flex items-baseline gap-1.5 text-muted-foreground text-sm">
          <span className="font-bold text-3xl text-foreground tabular-nums">
            {Math.max(...speeds)}
          </span>
          Mbit/s at the highest point
        </p>
        <Chart
          ariaLabel={`Speed on the internet line in Dublin, by ${span}`}
          definition={definition}
          height={220}
        />
      </FramePanel>
    </Frame>
  );
}
