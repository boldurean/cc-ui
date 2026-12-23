'use client';

import { areaY, defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { type BrushRange, type BrushXChange, brushX } from '@tanstack/charts/interaction/brush';
import { controlledSignal } from '@tanstack/charts/interaction/signal';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';

const year = [
  252, 206, 247, 286, 236, 273, 305, 248, 279, 303, 239, 265, 282, 213, 236, 250, 181, 205, 220,
  153, 183, 202, 142, 179, 204, 151, 196, 227, 179, 229, 262, 217, 268, 299, 252, 300, 326, 274,
  316, 334, 275, 311, 322, 256, 288, 294, 226, 257, 261, 194, 229, 236,
].map((tickets, index) => ({ tickets, week: index + 1 }));
const weeks = year.map(({ week }) => week);
type Weeks = BrushRange<number>;

const detailOf = ({ start, end }: Weeks) =>
  defineChart({
    marks: [
      crosshair({ x: true, y: false }),
      lineY(
        year.filter(({ week }) => week >= start && week <= end),
        { x: 'week', y: 'tickets', stroke: 'var(--chart-petrol)' }
      ),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([start, end]),
        axis: { ticks: { count: 4, format: (week) => (week % 1 === 0 ? `Week ${week}` : '') } },
      },
      y: { scale: scaleLinear().domain([100, 400]), grid: true, axis: { ticks: { count: 3 } } },
    },
    margin: { top: 8, right: 24, bottom: 24, left: 34 },
    focus: 'nearest-x',
    tooltip: {
      use: tooltip,
      items: [
        { id: 'week', label: 'Week', text: ({ datum }) => `${datum.week}` },
        { id: 'tickets', label: 'Tickets', text: ({ datum }) => `${datum.tickets}` },
      ],
    },
  });

const overviewOf = (range: Weeks, onChange: (next: Weeks) => void) =>
  defineChart({
    marks: [
      decorative(
        areaY(year, {
          x: 'week',
          y: 'tickets',
          fill: 'var(--chart-petrol)',
          fillOpacity: 0.12,
        })
      ),
      lineY(year, {
        x: 'week',
        y: 'tickets',
        stroke: 'var(--chart-petrol)',
        strokeWidth: 1.25,
      }),
    ],
    scales: {
      x: { scale: scaleLinear().domain([1, 52]), axis: false },
      y: { scale: scaleLinear().domain([0, 400]), axis: false },
    },
    margin: 0,
    focus: focusDisabled,
    keyboard: false,
    controls: [
      brushX({
        range: controlledSignal<Weeks, BrushXChange<number>>(range, onChange),
        values: weeks,
        format: (week) => `Week ${week}`,
        ariaLabel: 'Weeks to look at',
        startAriaLabel: 'From',
        endAriaLabel: 'To',
      }),
    ],
  });

export function InteractiveChart6() {
  const [range, setRange] = useState<Weeks>({ start: 30, end: 42 });
  const detail = useMemo(() => detailOf(range), [range]);
  const overview = useMemo(() => overviewOf(range, (next) => setRange(next)), [range]);

  return (
    <div className="grid w-full gap-3">
      <Chart
        ariaLabel={`Tickets from week ${range.start} to week ${range.end}`}
        definition={detail}
        height={200}
      />
      {/* The two sides of the window are as tall as the strip, not taller. */}
      <Chart
        ariaLabel="Tickets in all 52 weeks. Move the window to pick some"
        className="rounded-lg bg-muted [&_.handle]:[height:100%] [&_.handle]:[y:0px]"
        definition={overview}
        height={56}
      />
    </div>
  );
}
