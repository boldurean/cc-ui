import { defineChart, dot, link, text } from '@tanstack/charts';
import { forceLayout } from '@tanstack/charts/network/force';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { useMemo } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const kinds = { Server: 5, Laptop: 6, Printer: 3 };
const hubs = Object.keys(kinds).map((kind) => ({ id: `${kind}s`, hub: true }));
const devices = Object.entries(kinds).flatMap(([kind, count]) =>
  Array.from({ length: count }, (_, index) => ({ id: `${kind} ${index + 1}`, hub: false, kind }))
);
const cables = [
  ...devices.map(({ id, kind }) => ({ from: id, to: `${kind}s` })),
  { from: 'Servers', to: 'Laptops' },
  { from: 'Laptops', to: 'Printers' },
];
// Only while a chart is drawn: the layout touches a timer, and our server allows none while a file loads.
const layOut = () =>
  forceLayout([...hubs, ...devices], cables, {
    nodeKey: 'id',
    source: 'from',
    target: 'to',
    domainPadding: 0.12,
    iterations: 120,
    forces: [
      { type: 'link', distance: 46 },
      { type: 'manyBody', strength: -120 },
      { type: 'center', x: 0, y: 0 },
      { type: 'collide', radius: 10 },
    ],
  });

type Device = ReturnType<typeof layOut>['nodes'][number];

const above = { anchor: 'middle', dx: 0, dy: -13 } as const;
// The side of each switch where no line goes.
const freeSides: Record<string, { anchor: 'start' | 'end'; dx: number; dy: number }> = {
  Servers: { anchor: 'end', dx: -6, dy: -15 },
  Laptops: { anchor: 'start', dx: 10, dy: 15 },
  Printers: { anchor: 'start', dx: 14, dy: 6 },
};

const netWith = (
  named: (device: Device) => boolean,
  sideOf: (device: Device) => { anchor: 'start' | 'middle' | 'end'; dx: number; dy: number }
) => {
  const graph = layOut();

  return defineChart({
    marks: [
      link(graph.links, {
        x1: 'x1',
        y1: 'y1',
        x2: 'x2',
        y2: 'y2',
        key: ({ source, target }) => `${source}->${target}`,
        stroke: 'var(--chart-soft)',
        strokeWidth: 1.5,
      }),
      dot(
        graph.nodes.filter(({ hub }) => !hub),
        { x: 'x', y: 'y', key: 'id', r: 4, fill: 'var(--chart-teal)' }
      ),
      dot(
        graph.nodes.filter(({ hub }) => hub),
        { x: 'x', y: 'y', key: 'id', r: 7, fill: 'var(--chart-petrol)' }
      ),
      text(graph.nodes.filter(named), {
        x: 'x',
        y: 'y',
        text: 'id',
        key: 'id',
        anchor: (device) => sideOf(device).anchor,
        dx: (device) => sideOf(device).dx,
        dy: (device) => sideOf(device).dy,
        fontSize: 12,
        fontWeight: 500,
      }),
    ],
    scales: {
      x: { scale: scaleLinear().domain(graph.xDomain), axis: false },
      y: { scale: scaleLinear().domain(graph.yDomain), axis: false },
    },
    margin: { top: 16, right: 24, bottom: 8, left: 24 },
    ...still,
  });
};
const allNames = () =>
  netWith(
    () => true,
    () => above
  );
const hubNames = () =>
  netWith(
    ({ hub }) => hub,
    ({ id }) => freeSides[id] ?? above
  );

export const AllNames = () => {
  const definition = useMemo(() => allNames(), []);

  return (
    <Chart
      ariaLabel="A net where the names cover each other"
      className="w-full"
      definition={definition}
      height={210}
    />
  );
};
export const HubNames = () => {
  const definition = useMemo(() => hubNames(), []);

  return (
    <Chart
      ariaLabel="A net where only the three switches have names"
      className="w-full"
      definition={definition}
      height={210}
    />
  );
};
