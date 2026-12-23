import { defineChart, rect, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

// Each room is a box with its corners in meters.
const rooms = [
  { room: 'Oak', signal: 92, box: [0, 0, 12, 8] },
  { room: 'Birch', signal: 88, box: [12, 0, 21, 8] },
  { room: 'Maple', signal: 71, box: [21, 0, 30, 8] },
  { room: 'Pine', signal: 84, box: [0, 8, 10, 18] },
  { room: 'Elm', signal: 63, box: [10, 8, 19, 18] },
  { room: 'Alder', signal: 34, box: [19, 8, 30, 18] },
].map(({ box: [left = 0, top = 0, right = 0, bottom = 0], ...room }) => ({
  ...room,
  left,
  top,
  right,
  bottom,
  x: (left + right) / 2,
  y: (top + bottom) / 2,
}));
// The strongest first. The ink is the one that reads best on the color of the room.
const levels = [
  { over: 80, level: 'Strong', ink: 'var(--color-white)' },
  { over: 40, level: 'Good', ink: 'var(--foreground)' },
  { over: 0, level: 'Weak', ink: 'var(--color-black)' },
];
const levelOf = (signal: number) => levels.find(({ over }) => signal > over);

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
      color: ({ signal }) => levelOf(signal)?.level ?? 'Weak',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(rooms, {
        x: 'x',
        y: 'y',
        text: ({ room, signal }) => `${room} ${signal}%`,
        key: 'room',
        fill: ({ signal }) => levelOf(signal)?.ink ?? 'var(--foreground)',
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 30]), axis: false },
    y: { scale: scaleLinear().domain([18, 0]), axis: false },
  },
  color: {
    domain: levels.map(({ level }) => level),
    range: ['var(--chart-petrol)', 'var(--chart-soft)', 'var(--chart-orange)'],
  },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'room', label: 'Room' },
      { id: 'signal', label: 'Signal', text: ({ datum }) => `${datum.signal}%` },
    ],
  },
});

export function Map3() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Wi-Fi on floor 2</CardTitle>
        <CardDescription>Weak in Alder, 34%</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Wi-Fi in six rooms. The signal in Alder is weak, with 34%"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        One more access point would help
      </CardFooter>
    </Card>
  );
}
