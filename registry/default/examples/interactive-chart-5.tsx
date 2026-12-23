'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { type ChartCursorController, createChartCursor, cursorHost } from '@tanstack/charts/cursor';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { useState, useSyncExternalStore } from 'react';
import { Chart } from '@/registry/default/ui/charts';

const views = [
  {
    name: 'SRV-04',
    what: 'load',
    unit: '%',
    domain: [0, 100],
    color: 'var(--chart-petrol)',
    values: [
      26, 28, 16, 17, 29, 27, 28, 45, 51, 50, 64, 74, 69, 73, 82, 74, 65, 69, 61, 44, 44, 40, 24,
      22, 27,
    ],
  },
  {
    name: 'Rack RK-02',
    what: 'heat',
    unit: '°',
    domain: [15, 30],
    color: 'var(--chart-orange)',
    values: [
      19.4, 18.8, 18.2, 17.8, 17.6, 17.7, 18, 18.6, 19.3, 20.3, 21.2, 22.2, 23, 23.7, 24.2, 24.4,
      24.3, 24, 23.4, 22.6, 21.7, 20.7, 19.8, 19, 18.3,
    ],
  },
];
type View = (typeof views)[number];
type Cursor = ChartCursorController<number, number>;

const chartOf = ({ unit, domain, color, values }: View, cursor: Cursor) =>
  defineChart({
    marks: [
      crosshair({ x: true, y: false }),
      lineY(
        values.map((value, hour) => ({ hour, value })),
        { x: 'hour', y: 'value', stroke: color }
      ),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 24]),
        axis: { ticks: { values: [0, 6, 12, 18, 24], format: (hour) => `${hour}:00` } },
      },
      y: {
        scale: scaleLinear().domain(domain),
        grid: true,
        axis: { ticks: { values: domain, format: (value) => `${value}${unit}` } },
      },
    },
    margin: { top: 8, right: 18, bottom: 24, left: 38 },
    focus: 'nearest-x',
    // Both charts write to the same cursor and read from it.
    cursor: { use: cursorHost, controller: cursor, mode: 'focus', match: 'x' },
  });

/** The hour the pointer is on, in any chart that has this cursor. */
const useHour = (cursor: Cursor) => {
  const state = useSyncExternalStore(cursor.subscribe, cursor.getState, cursor.getState);
  return state?.anchor === 'value' ? state.value.x : undefined;
};

export function InteractiveChart5() {
  const [cursor] = useState<Cursor>(() => createChartCursor<number, number>());
  const [charts] = useState(() =>
    views.map((view) => ({ view, definition: chartOf(view, cursor) }))
  );
  const hour = useHour(cursor);

  return (
    <div className="grid w-full gap-4">
      {charts.map(({ view: { name, what, unit, values }, definition }) => (
        <div className="grid gap-1" key={name}>
          <p className="text-sm tabular-nums">
            {name}{' '}
            <span className="font-medium">
              {hour === undefined
                ? `up to ${Math.max(...values)}${unit}`
                : `${values.at(hour)}${unit} at ${hour}:00`}
            </span>
          </p>
          <Chart
            ariaLabel={`${name}, ${what} over one day, up to ${Math.max(...values)}${unit}`}
            definition={definition}
            height={124}
          />
        </div>
      ))}
    </div>
  );
}
