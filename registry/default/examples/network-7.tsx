import { defineChart, dot, link, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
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

const offices = [
  { name: 'Dublin', x: 0.8, y: 0.9, side: -18 },
  { name: 'Leeds', x: 3, y: 0.3, side: -18 },
  { name: 'Bristol', x: 2.7, y: 2.6, side: 20 },
  { name: 'Cork', x: 0, y: 2.8, side: 20 },
];

// The width of a line is the traffic on it, in Gbit/s.
const lines = [
  { from: 'Dublin', to: 'Leeds', traffic: 5 },
  { from: 'Leeds', to: 'Bristol', traffic: 3 },
  { from: 'Dublin', to: 'Bristol', traffic: 7 },
  { from: 'Bristol', to: 'Cork', traffic: 9 },
  { from: 'Dublin', to: 'Cork', traffic: 0 },
].flatMap((line) => {
  const start = offices.find(({ name }) => name === line.from);
  const end = offices.find(({ name }) => name === line.to);
  if (!start || !end) return [];

  return [
    { ...line, id: `${line.from} ${line.to}`, x1: start.x, y1: start.y, x2: end.x, y2: end.y },
  ];
});
const linesOf = (name: string) =>
  lines.filter(({ from, to, traffic }) => traffic > 0 && [from, to].includes(name));
const ends = { x1: 'x1', y1: 'y1', x2: 'x2', y2: 'y2', key: 'id' } as const;

const definition = defineChart({
  marks: [
    decorative(
      link(
        lines.filter(({ traffic }) => traffic > 0),
        { ...ends, stroke: 'var(--chart-soft)', strokeWidth: ({ traffic }) => traffic }
      )
    ),
    decorative(
      link(
        lines.filter(({ traffic }) => traffic === 0),
        { ...ends, stroke: 'var(--chart-orange)', strokeWidth: 2, strokeDasharray: '4 5' }
      )
    ),
    dot(offices, { x: 'x', y: 'y', key: 'name', r: 6, fill: 'var(--chart-petrol)' }),
    ...offices.map((office) =>
      decorative(text([office], { x: 'x', y: 'y', text: 'name', dy: office.side, fontSize: 12 }))
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([-0.4, 3.4]), axis: false },
    y: { scale: scaleLinear().domain([3.3, -0.2]), axis: false },
  },
  margin: 4,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'office', label: 'Office', text: ({ datum }) => datum.name },
      {
        id: 'lines',
        label: 'Lines that work',
        text: ({ datum }) => `${linesOf(datum.name).length}`,
      },
    ],
  },
});

export function Network7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>The line to Cork is cut</CardTitle>
        <CardAction>
          <Badge variant="warning">Since 08:20</Badge>
        </CardAction>
        <CardDescription>All goes through Bristol now</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Four offices and the lines between them. The one from Dublin to Cork is cut, and the one from Bristol to Cork carries the most"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
    </Card>
  );
}
