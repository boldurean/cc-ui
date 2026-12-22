import { d3Curve, defineChart, link, rect, text } from '@tanstack/charts';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const moves = [
  { from: 'Works', to: 'Sold', laptops: 118 },
  { from: 'Works', to: 'Given', laptops: 62 },
  { from: 'Broken', to: 'Recycled', laptops: 32 },
];
const colors = new Map([
  ['Works', 'var(--chart-petrol)'],
  ['Broken', 'var(--chart-gray)'],
  ['Sold', 'var(--chart-teal)'],
  ['Given', 'var(--chart-teal)'],
  ['Recycled', 'var(--chart-amber)'],
]);
const all = moves.reduce((sum, { laptops }) => sum + laptops, 0);
const usedAgain = moves.reduce(
  (sum, { from, laptops }) => sum + (from === 'Works' ? laptops : 0),
  0
);

const definition = defineChart({
  marks: [
    sankeyDiagram({
      nodes: [...colors.keys()].map((id) => ({ id })),
      links: moves,
      nodeKey: 'id',
      source: 'from',
      target: 'to',
      value: 'laptops',
      nodeWidth: 8,
      nodePadding: 22,
      inset: { right: 84 },
      marks: (layout) =>
        [
          link(layout.links, {
            x1: 'x1',
            y1: 'y1',
            x2: 'x2',
            y2: 'y2',
            key: 'key',
            curve: d3Curve(curveBumpX),
            stroke: ({ targetNode }) => colors.get(targetNode.data.id) ?? 'var(--chart-petrol)',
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
  color: { domain: [...colors.keys()], range: [...colors.values()] },
  guides: false,
  tooltip: {
    use: tooltip,
    items: [
      {
        id: 'step',
        label: 'Step',
        text: ({ datum }) => (datum.kind === 'node' ? datum.data.id : null),
      },
      {
        id: 'from',
        label: 'From',
        text: ({ datum }) => (datum.kind === 'node' ? null : datum.data.from),
      },
      {
        id: 'to',
        label: 'To',
        text: ({ datum }) => (datum.kind === 'node' ? null : datum.data.to),
      },
      { id: 'amount', label: 'Laptops', text: ({ datum }) => `${datum.value}` },
    ],
  },
});

export function Sankey4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>{all} old laptops</CardTitle>
        <CardDescription>Since January</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Where ${all} old laptops went. ${usedAgain} still worked and are used again`}
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        {Math.round((usedAgain / all) * 100)}% are used again
      </CardFooter>
    </Card>
  );
}
