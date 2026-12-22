'use client';

import { defineChart, lineY, rect, ruleX } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { type ChartCursorController, createChartCursor, cursorHost } from '@tanstack/charts/cursor';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { useState, useSyncExternalStore } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

// One number every 20 minutes, from midnight to 8:00. The backup ran in the marked time.
const backup = { from: 2, to: 4.4 };
const strips = [
  {
    name: 'Load',
    unit: '%',
    domain: [0, 100],
    values: [
      20, 24, 19, 22, 21, 23, 26, 82, 87, 85, 88, 84, 86, 80, 31, 20, 22, 19, 23, 21, 18, 22, 20,
      23, 19,
    ],
  },
  {
    name: 'Memory',
    unit: '%',
    domain: [0, 100],
    values: [
      42, 41, 43, 42, 42, 41, 44, 53, 56, 57, 56, 57, 55, 54, 44, 42, 41, 42, 43, 42, 41, 42, 42,
      43, 42,
    ],
  },
  {
    name: 'Temperature',
    unit: '°',
    domain: [15, 35],
    values: [
      22, 22, 22, 22, 22, 22, 22, 22, 23, 25, 26, 27, 28, 28, 28, 27, 26, 25, 24, 23, 22, 22, 22,
      22, 22,
    ],
  },
];
type Strip = (typeof strips)[number];
type Cursor = ChartCursorController<number, number>;
const rowsOf = (values: number[]) => values.map((value, step) => ({ value, step, hour: step / 3 }));
const clock = (step: number) => `${Math.floor(step / 3)}:${`${(step % 3) * 20}`.padStart(2, '0')}`;

const chartOf = ({ name, unit, domain, values }: Strip, cursor: Cursor) => {
  const isLast = name === strips.at(-1)?.name;

  return defineChart({
    marks: [
      decorative(
        rect([backup], {
          x1: 'from',
          x2: 'to',
          y1: () => domain.at(0) ?? 0,
          y2: () => domain.at(-1) ?? 0,
          fill: 'var(--chart-orange)',
          fillOpacity: 0.1,
        })
      ),
      decorative(ruleX([backup.from], { stroke: 'var(--chart-orange)', strokeWidth: 1.5 })),
      crosshair({ x: true, y: false }),
      lineY(rowsOf(values), { x: 'hour', y: 'value', stroke: 'var(--chart-petrol)' }),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 8]),
        axis: isLast && { ticks: { values: [0, 2, 4, 6, 8], format: (hour) => `${hour}:00` } },
      },
      y: {
        scale: scaleLinear().domain(domain),
        grid: true,
        axis: { ticks: { values: domain, format: (value) => `${value}${unit}` } },
      },
    },
    margin: { top: 6, right: 16, bottom: isLast ? 24 : 6, left: 42 },
    focus: 'nearest-x',
    cursor: { use: cursorHost, controller: cursor, mode: 'focus', match: 'x' },
  });
};

/** The step the pointer is on, in any of the three charts. */
const useStep = (cursor: Cursor) => {
  const state = useSyncExternalStore(cursor.subscribe, cursor.getState, cursor.getState);
  if (state?.anchor !== 'value' || state.value.x === undefined) return null;
  return Math.round(state.value.x * 3);
};

const Reading = ({
  strip: { name, unit, values },
  step,
}: {
  strip: Strip;
  step: number | null;
}) => (
  <p className="flex gap-2 text-sm tabular-nums">
    <span className="font-medium">{name}</span>
    <span className="text-muted-foreground">
      {step === null
        ? `up to ${Math.max(...values)}${unit}`
        : `${values.at(step)}${unit} at ${clock(step)}`}
    </span>
  </p>
);

export function MultipleCharts5() {
  // One pointer for all three charts.
  const [cursor] = useState<Cursor>(() => createChartCursor<number, number>());
  const [charts] = useState(() =>
    strips.map((strip) => ({ strip, definition: chartOf(strip, cursor) }))
  );
  const step = useStep(cursor);

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>SRV-04, last night</FrameTitle>
        <Badge variant="warning">Backup at 2:00</Badge>
      </FrameHeader>
      <FramePanel className="grid gap-3 p-4">
        {charts.map(({ strip, definition }) => (
          <div className="grid gap-1" key={strip.name}>
            <Reading step={step} strip={strip} />
            <Chart
              ariaLabel={`${strip.name} of SRV-04 from midnight to 8:00, up to ${Math.max(...strip.values)}${strip.unit}`}
              definition={definition}
              height={strip.name === strips.at(-1)?.name ? 104 : 84}
            />
          </div>
        ))}
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 text-muted-foreground text-sm">
        The backup makes it busy, then hot
        <Button size="sm" variant="outline">
          Move the backup
        </Button>
      </FrameFooter>
    </Frame>
  );
}
