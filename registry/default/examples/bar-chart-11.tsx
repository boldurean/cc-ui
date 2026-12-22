import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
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

const today = 'Thu';
const week = [
  { day: 'Mon', tickets: 64 },
  { day: 'Tue', tickets: 58 },
  { day: 'Wed', tickets: 71 },
  { day: 'Thu', tickets: 43 },
  { day: 'Fri', tickets: 0 },
];
const sum = week.reduce((before, { tickets }) => before + tickets, 0);

const definition = defineChart({
  marks: [
    barY(week, {
      x: 'day',
      y: 'tickets',
      fill: ({ day }) => (day === today ? 'var(--chart-petrol)' : 'var(--chart-soft)'),
      maxThickness: 36,
      radius: { end: 4 },
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.2) },
    y: { scale: scaleLinear().domain([0, 80]), grid: true, axis: { ticks: { count: 3 } } },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day' },
      { channel: 'y', label: 'Tickets' },
    ],
  },
});

export function BarChart11() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>New tickets</CardTitle>
        <CardDescription>Thursday until 14:00</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="New tickets by day this week. 43 today so far"
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-between px-5 pb-3 text-sm">
        <span className="text-muted-foreground">This week</span>
        <span className="font-medium tabular-nums">{sum} tickets</span>
      </CardFooter>
    </Card>
  );
}
