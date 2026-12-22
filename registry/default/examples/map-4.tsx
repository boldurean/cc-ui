import { defineChart, dot, lineY, rect, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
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

// Each room is a box with its corners in meters. The name of the team room stands left of the way.
const rooms = [
  { room: 'Oak', kind: 'Room', box: [0, 0, 11, 7], x: 5.5, y: 3.5 },
  { room: 'Birch', kind: 'Room', box: [11, 0, 20, 7], x: 15.5, y: 3.5 },
  { room: 'Kitchen', kind: 'Room', box: [20, 0, 30, 7], x: 25, y: 3.5 },
  { room: 'Hall', kind: 'Hall', box: [0, 7, 30, 11], x: 15, y: 9 },
  { room: 'Pine', kind: 'Room', box: [0, 11, 11, 18], x: 5.5, y: 14.5 },
  { room: 'Team room', kind: 'Room', box: [11, 11, 30, 18], x: 15.4, y: 14.5 },
].map(({ box: [left = 0, top = 0, right = 0, bottom = 0], ...room }) => ({
  ...room,
  left,
  top,
  right,
  bottom,
}));
const way = [
  { x: 0.8, y: 9 },
  { x: 22.5, y: 9 },
  { x: 22.5, y: 13.6 },
];

const definition = defineChart({
  marks: [
    rect(rooms, {
      x1: 'left',
      x2: 'right',
      y1: 'top',
      y2: 'bottom',
      key: 'room',
      inset: 1,
      radius: 4,
      color: 'kind',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(
        rooms.filter(({ kind }) => kind === 'Room'),
        { x: 'x', y: 'y', text: 'room', key: 'room', fontSize: 12, fontWeight: 500 }
      )
    ),
    decorative(lineY(way, { x: 'x', y: 'y', stroke: 'var(--chart-petrol)', strokeWidth: 2.5 })),
    decorative(
      dot(way.slice(0, 1), {
        x: 'x',
        y: 'y',
        r: 4,
        fill: 'var(--background)',
        stroke: 'var(--chart-petrol)',
        strokeWidth: 2,
      })
    ),
    decorative(dot(way.slice(-1), { x: 'x', y: 'y', r: 6, fill: 'var(--chart-orange)' })),
    decorative(
      text(way.slice(-1), {
        x: 'x',
        y: 'y',
        text: () => 'Desk 14',
        dy: 18,
        fontSize: 12,
        fontWeight: 600,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 30]), axis: false },
    y: { scale: scaleLinear().domain([18, 0]), axis: false },
  },
  color: { domain: ['Room', 'Hall'], range: ['var(--chart-soft)', 'var(--muted)'] },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [{ id: 'room', label: 'Room', text: ({ datum }) => datum.room }],
  },
});

export function Map4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Your desk today</CardTitle>
        <CardDescription>Floor 2, in the team room</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="A plan of floor 2. Go along the hall, and desk 14 is in the last room on the right"
          definition={definition}
          height={172}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Pick another desk
        </Button>
      </CardFooter>
    </Card>
  );
}
