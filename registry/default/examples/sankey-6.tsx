import { d3Curve, defineChart, link, rect, text } from '@tanstack/charts';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const costs = [
  { from: 'Budget', to: 'Hardware', euros: 210 },
  { from: 'Budget', to: 'Programs', euros: 160 },
  { from: 'Budget', to: 'Services', euros: 110 },
  { from: 'Hardware', to: 'Laptops', euros: 120 },
  { from: 'Hardware', to: 'Servers', euros: 60 },
  { from: 'Hardware', to: 'Screens', euros: 30 },
  { from: 'Programs', to: 'Licenses', euros: 100 },
  { from: 'Programs', to: 'Cloud', euros: 60 },
  { from: 'Services', to: 'Training', euros: 40 },
  { from: 'Services', to: 'Internet', euros: 40 },
  { from: 'Services', to: 'Repairs', euros: 30 },
];
const places = [...new Set(costs.flatMap(({ from, to }) => [from, to]))];
const nodes = places.map((id) => ({ id }));
// Only the part that grew stands out.
const colorOf = (id: string) => (id === 'Licenses' ? 'var(--chart-orange)' : 'var(--chart-petrol)');
const euros = (value: number) => `€${value}k`;

// In a narrow place there is room for the names only. The tooltip still says the numbers.
const definition = defineChart(
  ({ width }) => ({
    marks: [
      sankeyDiagram({
        nodes,
        links: costs,
        nodeKey: 'id',
        source: 'from',
        target: 'to',
        value: 'euros',
        nodeWidth: 8,
        nodePadding: 14,
        inset: { right: width < 400 ? 62 : 112 },
        marks: (layout) =>
          [
            link(layout.links, {
              x1: 'x1',
              y1: 'y1',
              x2: 'x2',
              y2: 'y2',
              key: 'key',
              curve: d3Curve(curveBumpX),
              stroke: ({ targetNode }) => colorOf(targetNode.data.id),
              strokeOpacity: 0.24,
              strokeWidth: (flow) => Math.max(1, flow.width),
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
              text: ({ data, value }) => (width < 400 ? data.id : `${data.id} ${euros(value)}`),
              key: 'key',
              anchor: 'start',
              dx: width < 400 ? 5 : 8,
              fontSize: width < 400 ? 11 : 12,
              fontWeight: 500,
            }),
          ] as const,
      }),
    ],
    scales: { x: null, y: null },
    color: { domain: places, range: places.map(colorOf) },
    guides: false,
  }),
  {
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
        { id: 'amount', label: 'Cost', text: ({ datum }) => euros(datum.value) },
      ],
    },
  }
);

export function Sankey6() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>IT budget 2027</FrameTitle>
        <Badge variant="warning">Licenses +18%</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="A budget of 480,000 euros in three groups and eight parts. Licenses grew the most"
          definition={definition}
          height={300}
        />
      </FramePanel>
    </Frame>
  );
}
