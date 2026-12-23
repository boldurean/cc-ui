import { d3Curve, defineChart, dot, link, text } from '@tanstack/charts';
import { treeLayout } from '@tanstack/charts/hierarchy/tree';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const devices = [
  { path: 'Router/SW-01/SRV-01' },
  { path: 'Router/SW-01/SRV-02' },
  { path: 'Router/SW-02/SRV-03' },
  { path: 'Router/SW-02/SRV-04' },
  { path: 'Router/SW-02/Printer 2' },
  { path: 'Router/SW-03/Floor 1' },
  { path: 'Router/SW-03/Floor 2' },
];
const { nodes, links } = treeLayout(devices, { path: 'path', delimiter: '/', orientation: 'left' });

// All that hangs on the broken switch is offline too.
const broken = 'SW-02';
const stateOf = (id: string) => (id.split('/').includes(broken) ? 'Offline' : 'Online');

const definition = defineChart({
  marks: [
    decorative(
      link(links, {
        x1: 'x1',
        y1: 'y1',
        x2: 'x2',
        y2: 'y2',
        key: 'id',
        curve: d3Curve(curveBumpX),
        stroke: ({ target }) =>
          stateOf(target) === 'Offline' ? 'var(--chart-orange)' : 'var(--chart-soft)',
        strokeWidth: 1.5,
      })
    ),
    dot(nodes, { x: 'x', y: 'y', key: 'id', r: 4.5, color: ({ id }) => stateOf(id) }),
    decorative(
      text(
        nodes.filter(({ external }) => external),
        { x: 'x', y: 'y', text: 'name', key: 'id', anchor: 'start', dx: 10, fontSize: 12 }
      )
    ),
    decorative(
      text(
        nodes.filter(({ internal }) => internal),
        { x: 'x', y: 'y', text: 'name', key: 'id', dy: -14, fontSize: 12 }
      )
    ),
  ],
  scales: { x: { scale: scaleLinear, axis: false }, y: { scale: scaleLinear, axis: false } },
  color: {
    domain: ['Online', 'Offline'],
    range: ['var(--chart-petrol)', 'var(--chart-orange)'],
  },
  margin: { top: 16, right: 60, bottom: 10, left: 22 },
  tooltip: {
    use: tooltip,
    items: [
      { id: 'device', label: 'Device', text: ({ datum }) => datum.name },
      { id: 'state', label: 'State', text: ({ datum }) => stateOf(datum.id) },
    ],
  },
});

export function Network4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>{broken} is down</CardTitle>
        <CardAction>
          <Badge variant="error">Since 09:12</Badge>
        </CardAction>
        <CardDescription>Three devices are offline</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`A router with three switches. ${broken} is down, with SRV-03, SRV-04 and Printer 2`}
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
    </Card>
  );
}
