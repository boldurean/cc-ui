'use client';

import { colorLegend, colorLegendItems, defineChart, dot, link } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { forceLayout } from '@tanstack/charts/network/force';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo } from 'react';
import { Chart } from '@/registry/default/ui/charts';

const groups = { Servers: 7, Laptops: 12, Printers: 4 };
const hubs = Object.keys(groups).map((kind) => ({ id: `Switch for ${kind}`, kind, size: 9 }));
const devices = Object.entries(groups).flatMap(([kind, count]) =>
  Array.from({ length: count }, (_, index) => ({
    id: `${kind.slice(0, -1)} ${index + 1}`,
    kind,
    size: 5,
  }))
);
const cables = [
  ...devices.map(({ id, kind }) => ({ from: id, to: `Switch for ${kind}` })),
  { from: 'Switch for Servers', to: 'Switch for Laptops' },
  { from: 'Switch for Laptops', to: 'Switch for Printers' },
  { from: 'Switch for Printers', to: 'Switch for Servers' },
];

// The layout runs while the chart is drawn, not while the file loads. It touches a timer for a moment,
// and a server such as Cloudflare Workers allows none before the first request.
const chartOf = () => {
  const graph = forceLayout([...hubs, ...devices], cables, {
    nodeKey: 'id',
    source: 'from',
    target: 'to',
    domainPadding: 0.08,
    iterations: 150,
    forces: [
      { type: 'link', distance: 30 },
      { type: 'manyBody', strength: -90 },
      { type: 'center', x: 0, y: 0 },
      { type: 'collide', radius: 10 },
    ],
  });

  return defineChart({
    marks: [
      decorative(
        link(graph.links, {
          x1: 'x1',
          y1: 'y1',
          x2: 'x2',
          y2: 'y2',
          key: ({ source, target }) => `${source}->${target}`,
          stroke: 'var(--chart-soft)',
          strokeWidth: 1.5,
        })
      ),
      dot(graph.nodes, {
        x: 'x',
        y: 'y',
        key: 'id',
        r: 'size',
        color: 'kind',
        stroke: 'var(--background)',
        strokeWidth: 2,
      }),
    ],
    scales: {
      x: { scale: scaleLinear().domain(graph.xDomain), axis: false },
      y: { scale: scaleLinear().domain(graph.yDomain), axis: false },
    },
    color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
    tooltip: {
      use: tooltip,
      items: [{ field: 'id', label: 'Device' }],
    },
  });
};

export function Network2() {
  const definition = useMemo(() => chartOf(), []);

  return (
    <Chart
      ariaLabel="Devices and the switch each one hangs on"
      definition={definition}
      height={320}
    />
  );
}
