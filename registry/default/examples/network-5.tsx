import { d3Curve, defineChart, dot, link, text } from '@tanstack/charts';
import { treeLayout } from '@tanstack/charts/hierarchy/tree';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const rights = [
  { path: 'You/Everybody/Mail' },
  { path: 'You/Everybody/Files' },
  { path: 'You/Help desk/Tickets' },
  { path: 'You/Help desk/Remote help' },
  { path: 'You/On call/Door to Hall 1' },
];
const { nodes, links } = treeLayout(rights, { path: 'path', delimiter: '/', orientation: 'left' });
const groupOf = (id: string) => id.split('/').at(-2) ?? '';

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
        stroke: 'var(--chart-soft)',
        strokeWidth: 1.5,
      })
    ),
    decorative(
      dot(
        nodes.filter(({ internal }) => internal),
        { x: 'x', y: 'y', key: 'id', r: 4.5, fill: 'var(--chart-petrol)' }
      )
    ),
    dot(
      nodes.filter(({ external }) => external),
      { x: 'x', y: 'y', key: 'id', r: 4.5, fill: 'var(--chart-petrol)' }
    ),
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
  margin: { top: 18, right: 88, bottom: 8, left: 16 },
  tooltip: {
    use: tooltip,
    items: [
      { id: 'right', label: 'You can open', text: ({ datum }) => datum.name },
      { id: 'group', label: 'Because of', text: ({ datum }) => groupOf(datum.id) },
    ],
  },
});

export function Network5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>What you can open</CardTitle>
        <CardDescription>Three groups give you access</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Your three groups and the five things they open"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Ask for more
        </Button>
      </CardFooter>
    </Card>
  );
}
