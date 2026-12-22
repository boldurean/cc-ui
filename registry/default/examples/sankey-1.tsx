import { defineChart, link, rect, text } from '@tanstack/charts';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { tooltip } from '@tanstack/charts/tooltip';
import type { ChartCurve } from '@tanstack/charts';
import { Chart } from '@/registry/default/ui/charts';

const places = ['Bought', 'Returned', 'In use', 'In stock', 'Repair', 'Sold', 'Recycled'];
const nodes = places.map((id) => ({ id }));
const moves = [
  { from: 'Bought', to: 'In use', laptops: 210 },
  { from: 'Bought', to: 'In stock', laptops: 60 },
  { from: 'Returned', to: 'In stock', laptops: 70 },
  { from: 'Returned', to: 'Repair', laptops: 50 },
  { from: 'In stock', to: 'Sold', laptops: 85 },
  { from: 'Repair', to: 'Sold', laptops: 22 },
  { from: 'Repair', to: 'Recycled', laptops: 28 },
];
const colors: Record<string, string> = {
  Repair: 'var(--chart-amber)',
  Sold: 'var(--chart-teal)',
  Recycled: 'var(--chart-orange)',
};
const colorOf = (id: string) => colors[id] ?? 'var(--chart-petrol)';

// A soft S from the end of one bar to the start of the next.
const wave: ChartCurve = {
  line: ([[x1, y1] = [0, 0], [x2, y2] = [0, 0]]) =>
    `M${x1},${y1}C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`,
  area: () => '',
};

const definition = defineChart({
  marks: [
    sankeyDiagram({
      nodes,
      links: moves,
      nodeKey: 'id',
      source: 'from',
      target: 'to',
      value: 'laptops',
      nodeWidth: 8,
      nodePadding: 24,
      inset: { right: 72 },
      marks: (layout) =>
        [
          link(layout.links, {
            x1: 'x1',
            y1: 'y1',
            x2: 'x2',
            y2: 'y2',
            key: 'key',
            curve: wave,
            stroke: ({ targetNode }) => colorOf(targetNode.data.id),
            strokeOpacity: 0.24,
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
            text: ({ data, value }) => `${data.id} ${value}`,
            key: 'key',
            anchor: 'start',
            dx: 8,
            fontSize: 12,
            fontWeight: 500,
          }),
        ] as const,
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: places, range: places.map(colorOf) },
  guides: false,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      {
        id: 'move',
        label: 'Laptops',
        text: ({ datum }) =>
          datum.kind === 'node'
            ? `${datum.data.id}: ${datum.value}`
            : `${datum.data.from} to ${datum.data.to}: ${datum.value}`,
      },
    ],
  },
});

export function Sankey1() {
  return (
    <Chart
      ariaLabel="Where laptops come from and where they go"
      definition={definition}
      height={300}
    />
  );
}
