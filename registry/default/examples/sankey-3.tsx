import { d3Curve, defineChart, link, rect, text } from '@tanstack/charts';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const moves = [
  { from: 'Feed A', to: 'UPS 1', amount: 19 },
  { from: 'Feed B', to: 'UPS 2', amount: 14.4 },
  { from: 'UPS 1', to: 'RK-01', amount: 4 },
  { from: 'UPS 1', to: 'RK-02', amount: 3.5 },
  { from: 'UPS 1', to: 'RK-03', amount: 6.2 },
  { from: 'UPS 1', to: 'RK-04', amount: 3.6 },
  { from: 'UPS 1', to: 'RK-05', amount: 1.7 },
  { from: 'UPS 2', to: 'RK-01', amount: 4 },
  { from: 'UPS 2', to: 'RK-02', amount: 3.5 },
  { from: 'UPS 2', to: 'RK-04', amount: 3.5 },
  { from: 'UPS 2', to: 'RK-05', amount: 3.4 },
];
const places = [...new Set(moves.flatMap(({ from, to }) => [from, to]))];
const nodes = places.map((id) => ({ id }));
// The rack with one feed only stands out. If that feed stops, the rack stops too.
const colorOf = (id: string) => (id === 'RK-03' ? 'var(--chart-orange)' : 'var(--chart-petrol)');

// In a narrow place there is room for the names only. The tooltip still says the numbers.
const definition = defineChart(
  ({ width }) => ({
    marks: [
      sankeyDiagram({
        nodes,
        links: moves,
        nodeKey: 'id',
        source: 'from',
        target: 'to',
        value: 'amount',
        nodeWidth: 8,
        nodePadding: 18,
        inset: { right: width < 240 ? 50 : 92 },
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
              text: ({ data, value }) =>
                width < 240 ? data.id : `${data.id} ${value.toFixed(1)} kW`,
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
        { id: 'amount', label: 'Kilowatts', text: ({ datum }) => `${datum.value}` },
      ],
    },
  }
);

export function Sankey3() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="flex-row items-start justify-between gap-4 px-4">
        <div>
          <FrameTitle>Power in Hall 1</FrameTitle>
          <FrameDescription>From two feeds to five racks</FrameDescription>
        </div>
        <Badge variant="warning">1 rack at risk</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Power from two feeds to five racks. Rack RK-03 hangs on feed A only"
          definition={definition}
          height={280}
        />
      </FramePanel>
      <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
        RK-03 gets power from feed A only. If it stops, the rack stops too
      </FrameFooter>
    </Frame>
  );
}
