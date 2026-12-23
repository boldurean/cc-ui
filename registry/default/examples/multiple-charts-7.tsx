'use client';

import { areaY, defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Listbox, ListboxItem, ListboxList } from '@/registry/default/ui/listbox';

const chartOf = (loads: number[]) => {
  const hours = loads.map((load, index) => ({ load, hour: index * 2 }));

  return defineChart({
    // Every server has the same hours and the same scale, so one line can turn into the next.
    svgAnimation: { duration: 400, easing: 'ease-out' },
    marks: [
      crosshair({ x: true, y: false }),
      decorative(
        areaY(hours, { x: 'hour', y: 'load', fill: 'var(--chart-petrol)', fillOpacity: 0.12 })
      ),
      lineY(hours, { x: 'hour', y: 'load', stroke: 'var(--chart-petrol)' }),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 24]),
        axis: { ticks: { values: [0, 8, 16, 24], format: (hour) => `${hour}:00` } },
      },
      y: {
        scale: scaleLinear().domain([0, 100]),
        grid: true,
        axis: { ticks: { count: 2, format: (load) => `${load}%` } },
      },
    },
    margin: { right: 18 },
    focus: 'nearest-x',
    tooltip: {
      use: tooltip,
      items: [
        { id: 'hour', label: 'Time', text: ({ datum }) => `${datum.hour}:00` },
        { id: 'load', label: 'Load', text: ({ datum }) => `${datum.load}%` },
      ],
    },
  });
};

// The load of yesterday, every two hours from midnight to midnight.
const servers = [
  { name: 'SRV-01', work: 'Mail', loads: [18, 16, 15, 19, 38, 49, 44, 46, 42, 31, 24, 20, 18] },
  { name: 'SRV-02', work: 'Files', loads: [30, 28, 27, 31, 40, 48, 51, 57, 62, 50, 41, 35, 31] },
  { name: 'SRV-03', work: 'Print', loads: [4, 3, 3, 5, 12, 17, 21, 18, 14, 8, 5, 4, 4] },
  { name: 'SRV-04', work: 'Backups', loads: [33, 36, 34, 38, 37, 44, 66, 85, 71, 48, 37, 35, 33] },
  { name: 'SRV-05', work: 'Phones', loads: [6, 5, 5, 9, 24, 36, 31, 33, 29, 17, 9, 7, 6] },
].map(({ loads, ...server }) => {
  const most = Math.max(...loads);
  return { ...server, most, busiest: loads.indexOf(most) * 2, definition: chartOf(loads) };
});

export function MultipleCharts7() {
  const [picked, setPicked] = useState('SRV-04');
  const server = servers.find(({ name }) => name === picked);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>How busy are the servers</FrameTitle>
        <FrameDescription>The highest load of yesterday</FrameDescription>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[13rem_1fr] items-start gap-5 p-4">
        <Listbox onValueChange={(value) => value && setPicked(value)} value={picked}>
          <ListboxList aria-label="Servers" className="max-h-none">
            {servers.map(({ name, work, most }) => (
              <ListboxItem key={name} value={name}>
                <span className="flex gap-2 tabular-nums">
                  {name}
                  <span className="text-muted-foreground">{work}</span>
                  <span className="ms-auto">{most}%</span>
                </span>
              </ListboxItem>
            ))}
          </ListboxList>
        </Listbox>
        {server && (
          <Chart
            ariaLabel={`Load of ${server.name} yesterday, up to ${server.most}% at ${server.busiest}:00`}
            definition={server.definition}
            height={210}
            initialWidth={400}
          />
        )}
      </FramePanel>
      {server && (
        <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 text-muted-foreground text-sm">
          <span aria-live="polite">
            {server.name} is busiest at {server.busiest}:00
          </span>
          <Button size="sm" variant="outline">
            Open {server.name}
          </Button>
        </FrameFooter>
      )}
    </Frame>
  );
}
