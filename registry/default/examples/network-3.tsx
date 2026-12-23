'use client';

import { d3Curve, defineChart, dot, link, text } from '@tanstack/charts';
import { treeLayout } from '@tanstack/charts/hierarchy/tree';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { curveBumpX } from 'd3-shape';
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

const devices = [
  { path: 'Router/Switch 1/SRV-01, Mail' },
  { path: 'Router/Switch 1/SRV-02, Files' },
  { path: 'Router/Switch 2/SRV-04, Backups' },
  { path: 'Router/Switch 2/SRV-05, Phones' },
  { path: 'Router/Switch 2/Printer, Floor 2' },
  { path: 'Router/Switch 3/Wi-Fi, Floor 1' },
  { path: 'Router/Switch 3/Wi-Fi, Floor 2' },
];
const { nodes, links } = treeLayout(devices, { path: 'path', delimiter: '/', orientation: 'left' });
const ends = nodes.filter(({ external }) => external);
const middles = nodes.filter(({ internal }) => internal);

const chartOf = (picked: string) => {
  const stops = (id: string) => id.split('/').includes(picked);

  return defineChart({
    marks: [
      decorative(
        link(links, {
          x1: 'x1',
          y1: 'y1',
          x2: 'x2',
          y2: 'y2',
          key: 'id',
          curve: d3Curve(curveBumpX),
          stroke: ({ target }) => (stops(target) ? 'var(--chart-orange)' : 'var(--chart-soft)'),
          strokeWidth: 1.5,
        })
      ),
      dot(nodes, {
        x: 'x',
        y: 'y',
        key: 'id',
        r: 4.5,
        color: ({ id }) => (stops(id) ? 'Stops' : 'Goes on'),
      }),
      decorative(
        text(ends, {
          x: 'x',
          y: 'y',
          text: 'name',
          key: 'id',
          anchor: 'start',
          dx: 10,
          fontSize: 12,
        })
      ),
      decorative(text(middles, { x: 'x', y: 'y', text: 'name', key: 'id', dy: -14, fontSize: 12 })),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleLinear, axis: false },
    },
    color: {
      domain: ['Goes on', 'Stops'],
      range: ['var(--chart-petrol)', 'var(--chart-orange)'],
    },
    margin: { top: 16, right: 102, bottom: 12, left: 20 },
  });
};

const Details = ({ picked }: { picked: string }) => {
  const below = ends.filter(({ id, name }) => name !== picked && id.split('/').includes(picked));

  return (
    <div className="flex h-full flex-col gap-3 text-sm">
      <div>
        <p className="font-medium">{picked}</p>
        <p className="text-muted-foreground">
          {below.length === 0 ? 'Nothing else stops' : `${below.length} devices stop with it`}
        </p>
      </div>
      <ul className="text-muted-foreground">
        {below.map(({ id, name }) => (
          <li key={id}>{name}</li>
        ))}
      </ul>
      <Button className="mt-auto self-start" size="sm" variant="outline">
        Plan the repair
      </Button>
    </div>
  );
};

export function Network3() {
  const [picked, setPicked] = useState('Switch 2');
  const definition = useMemo(() => chartOf(picked), [picked]);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>What stops with {picked}</FrameTitle>
        <FrameDescription>Press a device to see what hangs on it</FrameDescription>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] gap-5 p-4">
        <Chart
          ariaLabel={`What stops when ${picked} stops`}
          definition={definition}
          height={260}
          initialWidth={434}
          onSelect={(point) => point && setPicked(point.datum.name)}
        />
        <div aria-live="polite">
          <Details picked={picked} />
        </div>
      </FramePanel>
    </Frame>
  );
}
