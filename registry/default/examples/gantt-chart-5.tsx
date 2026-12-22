import { defineChart, rect, ruleX } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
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

// Hours as numbers, so 10.5 is half past ten.
const now = 13 + 20 / 60;
const meetings = [
  { room: 'Room A', from: 9, to: 10.5 },
  { room: 'Room A', from: 13, to: 15 },
  { room: 'Room B', from: 8.5, to: 12 },
  { room: 'Room B', from: 12.5, to: 14.5 },
  { room: 'Room C', from: 10, to: 11 },
  { room: 'Room C', from: 16, to: 17.5 },
  { room: 'Room D', from: 9.5, to: 12.5 },
  { room: 'Room D', from: 13, to: 16.5 },
].map((meeting) => ({ ...meeting, state: 'Taken' }));
const free = [{ room: 'Room C', from: now, to: 16, state: 'Free' }];

const clock = (hour: number) =>
  `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`;
const bar = { x1: 'from', x2: 'to', y: 'room', inset: 1, radius: 4 } as const;

const definition = defineChart({
  marks: [
    rect(meetings, {
      ...bar,
      key: ({ room, from }) => `${room} ${from}`,
      fill: 'var(--chart-soft)',
    }),
    rect(free, {
      ...bar,
      key: 'room',
      fill: 'color-mix(in oklab, var(--chart-teal) 16%, var(--background))',
      stroke: 'var(--chart-teal)',
      strokeWidth: 1.5,
    }),
    ruleX([now], { stroke: 'var(--foreground)', strokeDasharray: '3 3' }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([8, 18]),
      axis: {
        ticks: {
          values: [8, 10.5, now, 16],
          format: (hour) => (hour === now ? 'Now' : clock(hour)),
        },
      },
    },
    y: {
      scale: scaleBand<string>().domain(['Room A', 'Room B', 'Room C', 'Room D']).padding(0.4),
    },
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'room', label: 'Room' },
      { field: 'state', label: 'State' },
      {
        id: 'time',
        label: 'Time',
        text: ({ datum }) => `${clock(datum.from)} to ${clock(datum.to)}`,
      },
    ],
  },
});

export function GanttChart5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Meeting rooms today</CardTitle>
        <CardDescription>Room C is free until 16:00</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Meetings in four rooms today. Only room C is free now, until 16:00"
          definition={definition}
          height={170}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Book Room C
        </Button>
      </CardFooter>
    </Card>
  );
}
