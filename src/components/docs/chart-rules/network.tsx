import { defineChart, dot, link, text } from '@tanstack/charts';
import { forceLayout } from '@tanstack/charts/network/force';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const kinds = { Server: 5, Laptop: 6, Printer: 3 };
const hubs = Object.keys(kinds).map((kind) => ({ id: `Switch ${kind}`, hub: true }));
const devices = Object.entries(kinds).flatMap(([kind, count]) =>
  Array.from({ length: count }, (_, index) => ({ id: `${kind} ${index + 1}`, hub: false, kind }))
);
const cables = [
  ...devices.map(({ id, kind }) => ({ from: id, to: `Switch ${kind}` })),
  { from: 'Switch Server', to: 'Switch Laptop' },
  { from: 'Switch Laptop', to: 'Switch Printer' },
];
const graph = forceLayout([...hubs, ...devices], cables, {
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

const netWith = (named: (node: (typeof graph.nodes)[number]) => boolean) =>
  defineChart({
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
        dy: -13,
        fontSize: 11,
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
const allNames = netWith(() => true);
const hubNames = netWith(({ hub }) => hub);

export const AllNames = () => (
  <Chart
    ariaLabel="A net where the names cover each other"
    className="w-full"
    definition={allNames}
    height={210}
  />
);
export const HubNames = () => (
  <Chart
    ariaLabel="A net where only the three switches have names"
    className="w-full"
    definition={hubNames}
    height={210}
  />
);
