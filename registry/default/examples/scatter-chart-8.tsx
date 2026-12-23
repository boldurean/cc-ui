'use client';

import { defineChart, dot } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const servers = [
  { id: 'SRV-01', job: 'Mail', load: 34, heat: 41 },
  { id: 'SRV-02', job: 'Files', load: 58, heat: 52 },
  { id: 'SRV-03', job: 'Backup', load: 21, heat: 36 },
  { id: 'SRV-04', job: 'Website', load: 72, heat: 61 },
  { id: 'SRV-05', job: 'Phones', load: 27, heat: 71 },
  { id: 'SRV-06', job: 'Database', load: 86, heat: 68 },
  { id: 'SRV-07', job: 'Tickets', load: 45, heat: 47 },
  { id: 'SRV-08', job: 'Print', load: 12, heat: 33 },
  { id: 'SRV-09', job: 'Test', load: 64, heat: 55 },
  { id: 'SRV-10', job: 'Archive', load: 39, heat: 43 },
];

const chartOf = (picked: string) =>
  defineChart({
    marks: [
      dot(servers, {
        x: 'load',
        y: 'heat',
        key: 'id',
        color: ({ id }) => (id === picked ? 'Picked' : 'Other'),
        r: 6,
      }),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 100]),
        axis: { label: 'Load', ticks: { count: 5, format: (load) => `${load}%` } },
      },
      y: {
        scale: scaleLinear().domain([30, 80]),
        grid: true,
        axis: { ticks: { count: 5, format: (heat) => `${heat}°` } },
      },
    },
    color: { domain: ['Other', 'Picked'], range: ['var(--chart-soft)', 'var(--chart-petrol)'] },
    tooltip: {
      use: tooltip,
      items: [
        { field: 'id', label: 'Server' },
        { id: 'load', label: 'Load', text: ({ datum }) => `${datum.load}%` },
        { id: 'heat', label: 'Heat', text: ({ datum }) => `${datum.heat}°` },
      ],
    },
  });

const Details = ({ id, job, load, heat }: (typeof servers)[number]) => (
  <div className="flex h-full flex-col gap-3 text-sm">
    <p>
      <span className="font-medium">{id}</span>
      <span className="block text-muted-foreground">{job}</span>
    </p>
    <p className="text-muted-foreground">
      {load}% load and {heat}°.{' '}
      {heat > load + 30 ? 'That is hot for so little work. Is a fan broken?' : 'That is normal.'}
    </p>
    <Button className="mt-auto self-start" size="sm" variant="outline">
      Open server
    </Button>
  </div>
);

export function ScatterChart8() {
  const [picked, setPicked] = useState('SRV-05');
  const definition = useMemo(() => chartOf(picked), [picked]);
  const details = servers.find(({ id }) => id === picked);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>Load and heat of the servers</FrameTitle>
        <FrameDescription>Press a dot to see which server it is</FrameDescription>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] gap-5 p-4">
        <Chart
          ariaLabel="Ten servers by load and heat. SRV-05 is hot with little load"
          definition={definition}
          height={240}
          initialWidth={434}
          onSelect={(point) => point && setPicked(point.datum.id)}
        />
        <div aria-live="polite">{details ? <Details {...details} /> : null}</div>
      </FramePanel>
    </Frame>
  );
}
