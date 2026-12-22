import { d3Curve, defineChart, link, rect, text } from '@tanstack/charts';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { curveBumpX } from 'd3-shape';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const places = ['Bought', 'Returned', 'In use', 'In stock', 'Sold', 'Recycled'];
const nodes = places.map((id) => ({ id }));
const moves = [
  { from: 'Bought', to: 'In use', laptops: 210 },
  { from: 'Bought', to: 'In stock', laptops: 60 },
  { from: 'Returned', to: 'In stock', laptops: 90 },
  { from: 'In stock', to: 'Sold', laptops: 105 },
  { from: 'In stock', to: 'Recycled', laptops: 45 },
];
const all: Record<string, string> = {
  Bought: 'var(--chart-sky)',
  Returned: 'var(--chart-amber)',
  'In use': 'var(--chart-petrol)',
  'In stock': 'var(--chart-gray)',
  Sold: 'var(--chart-teal)',
  Recycled: 'var(--chart-orange)',
};
const ends: Record<string, string> = {
  Sold: 'var(--chart-teal)',
  Recycled: 'var(--chart-orange)',
};

const flowsIn = (colors: Record<string, string>, side: 'source' | 'target') => {
  const colorOf = (id: string) => colors[id] ?? 'var(--chart-petrol)';
  return defineChart({
    marks: [
      sankeyDiagram({
        nodes,
        links: moves,
        nodeKey: 'id',
        source: 'from',
        target: 'to',
        value: 'laptops',
        nodeWidth: 8,
        nodePadding: 20,
        inset: { right: 60 },
        marks: (layout) =>
          [
            link(layout.links, {
              x1: 'x1',
              y1: 'y1',
              x2: 'x2',
              y2: 'y2',
              key: 'key',
              curve: d3Curve(curveBumpX),
              stroke: ({ sourceNode, targetNode }) =>
                colorOf((side === 'source' ? sourceNode : targetNode).data.id),
              strokeOpacity: side === 'source' ? 0.6 : 0.24,
              strokeWidth: ({ width }) => Math.max(1, width),
              lineCap: 'butt',
            }),
            rect(layout.nodes, {
              x1: 'x0',
              x2: 'x1',
              y1: 'y0',
              y2: 'y1',
              key: 'key',
              inset: 0,
              radius: 2,
              color: ({ data }) => data.id,
            }),
            text(layout.nodes, {
              x: 'x1',
              y: 'y',
              text: ({ data }) => data.id,
              key: 'key',
              anchor: 'start',
              dx: 6,
              fontSize: 11,
            }),
          ] as const,
      }),
    ],
    scales: { x: null, y: null },
    color: { domain: places, range: places.map(colorOf) },
    guides: false,
    ...still,
  });
};
const loudFlows = flowsIn(all, 'source');
const calmFlows = flowsIn(ends, 'target');

export const LoudFlows = () => (
  <Chart
    ariaLabel="Every band in another color"
    className="w-full"
    definition={loudFlows}
    height={200}
  />
);
export const CalmFlows = () => (
  <Chart
    ariaLabel="Only the two ends that matter have a color"
    className="w-full"
    definition={calmFlows}
    height={200}
  />
);
