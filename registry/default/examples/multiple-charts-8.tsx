'use client';

import { defineChart, dot, lineY, ruleX } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { useMemo, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

// The load of yesterday, every two hours from midnight to midnight.
const servers = [
  { name: 'Website', loads: [20, 18, 17, 22, 41, 52, 46, 38, 30, 24, 22, 21, 20] },
  { name: 'Database', loads: [28, 26, 27, 25, 30, 38, 61, 89, 64, 40, 31, 29, 27] },
  { name: 'Mail', loads: [24, 22, 23, 25, 30, 34, 33, 37, 43, 36, 28, 25, 24] },
].map(({ name, loads }) => ({
  name,
  most: Math.max(...loads),
  color: Math.max(...loads) > 80 ? 'var(--chart-orange)' : 'var(--chart-petrol)',
  rows: loads.map((load, index) => ({ load, hour: index * 2 })),
}));
type Server = (typeof servers)[number];
const loadAt = (rows: Server['rows'], hour: number) =>
  rows.find((row) => row.hour === hour)?.load ?? 0;

const chartOf = ({ rows, color }: Server, hour: number) =>
  defineChart({
    marks: [
      decorative(ruleX([hour], { stroke: 'var(--chart-gray)' })),
      lineY(rows, { x: 'hour', y: 'load', stroke: color }),
      decorative(
        dot(
          rows.filter((row) => row.hour === hour),
          { x: 'hour', y: 'load', r: 4.5, fill: 'var(--background)', stroke: color, strokeWidth: 2 }
        )
      ),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 24]),
        axis: { ticks: { values: [0, 12, 24], format: (time) => `${time}:00` } },
      },
      y: {
        scale: scaleLinear().domain([0, 100]),
        grid: true,
        axis: { ticks: { values: [0, 100], format: (load) => `${load}%` } },
      },
    },
    margin: { top: 8, right: 18, bottom: 24, left: 38 },
    focus: 'nearest-x',
    focusRing: false,
  });

export function MultipleCharts8() {
  // The last hour stays when the pointer goes, so there is always a time to compare.
  const [hour, setHour] = useState(14);
  const charts = useMemo(
    () => servers.map((server) => ({ ...server, definition: chartOf(server, hour) })),
    [hour]
  );

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>The same minute on three servers</FrameTitle>
        <Badge className="tabular-nums" variant="secondary">
          Yesterday at {hour}:00
        </Badge>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-3 gap-5 p-4">
        {charts.map(({ name, most, rows, definition }) => (
          <div className="grid min-w-0 gap-2" key={name}>
            <p className="flex justify-between gap-2 text-sm">
              {name}
              <span className="font-medium tabular-nums">{loadAt(rows, hour)}%</span>
            </p>
            <Chart
              ariaLabel={`Load of ${name} yesterday, up to ${most}%`}
              definition={definition}
              height={160}
              initialWidth={200}
              onFocusChange={(point) => point && setHour(point.datum.hour)}
            />
          </div>
        ))}
      </FramePanel>
      <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
        Only the database was busy, so the network is fine
      </FrameFooter>
    </Frame>
  );
}
