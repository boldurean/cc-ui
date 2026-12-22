import { d3Curve, defineChart, link, rect, text } from '@tanstack/charts';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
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
  { from: 'Phone', to: 'Help desk', amount: 100 },
  { from: 'Phone', to: 'Hardware', amount: 20 },
  { from: 'Mail', to: 'Help desk', amount: 140 },
  { from: 'Mail', to: 'Network', amount: 40 },
  { from: 'Mail', to: 'Hardware', amount: 30 },
  { from: 'Portal', to: 'Help desk', amount: 190 },
  { from: 'Portal', to: 'Network', amount: 88 },
  { from: 'Portal', to: 'Hardware', amount: 40 },
  { from: 'Help desk', to: 'Solved at once', amount: 330 },
  { from: 'Help desk', to: 'Solved later', amount: 88 },
  { from: 'Help desk', to: 'Still open', amount: 12 },
  { from: 'Network', to: 'Solved at once', amount: 24 },
  { from: 'Network', to: 'Solved later', amount: 84 },
  { from: 'Network', to: 'Still open', amount: 20 },
  { from: 'Hardware', to: 'Solved at once', amount: 18 },
  { from: 'Hardware', to: 'Solved later', amount: 58 },
  { from: 'Hardware', to: 'Still open', amount: 14 },
];
const places = [...new Set(moves.flatMap(({ from, to }) => [from, to]))];
const nodes = places.map((id) => ({ id }));
// Only the tickets nobody has solved yet stand out.
const colorOf = (id: string) =>
  id === 'Still open' ? 'var(--chart-orange)' : 'var(--chart-petrol)';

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
        inset: { right: width < 300 ? 80 : 112 },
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
              text: ({ data, value }) => (width < 300 ? data.id : `${data.id} ${value}`),
              key: 'key',
              anchor: 'start',
              dx: width < 300 ? 6 : 8,
              fontSize: width < 300 ? 11 : 12,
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
        { id: 'amount', label: 'Tickets', text: ({ datum }) => `${datum.value}` },
      ],
    },
  }
);

export function Sankey2() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>The way of a ticket</FrameTitle>
        <FrameDescription>648 tickets in November</FrameDescription>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="648 tickets from phone, mail and portal to three teams. 46 are still open"
          definition={definition}
          height={280}
        />
      </FramePanel>
      <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
        46 tickets are still open, the most at Network
      </FrameFooter>
    </Frame>
  );
}
