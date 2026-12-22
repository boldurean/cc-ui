import { defineChart, lineY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const days = [
  { day: 'Mon', now: 52, before: 48 },
  { day: 'Tue', now: 61, before: 55 },
  { day: 'Wed', now: 58, before: 60 },
  { day: 'Thu', now: 74, before: 57 },
  { day: 'Fri', now: 73, before: 54 },
];
const closed = days.reduce((sum, { now }) => sum + now, 0);
const closedBefore = days.reduce((sum, { before }) => sum + before, 0);
const growth = Math.round((closed / closedBefore - 1) * 100);

const definition = defineChart({
  marks: [
    lineY(days, {
      x: 'day',
      y: 'before',
      z: () => 'Last week',
      stroke: 'var(--chart-gray)',
      strokeDasharray: '4 3',
      lineCap: 'butt',
      strokeWidth: 1.5,
    }),
    lineY(days, { x: 'day', y: 'now', z: () => 'This week', stroke: 'var(--chart-petrol)' }),
  ],
  scales: {
    x: { scale: () => scalePoint<string>() },
    y: { scale: scaleLinear().domain([40, 80]), grid: true, axis: { ticks: { count: 3 } } },
  },
  focus: 'group-x',
  tooltip,
});

export function LineChart6() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Closed tickets</CardTitle>
        <CardAction>
          <Badge variant="success">+{growth}%</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="grid gap-3">
        <p className="flex items-baseline gap-1.5 text-muted-foreground text-sm">
          <span className="font-bold text-3xl text-foreground tabular-nums">{closed}</span>
          this week
        </p>
        <Chart
          ariaLabel="Closed tickets by day, this week and last week"
          definition={definition}
          height={140}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        The dashed line is last week, {closedBefore} tickets
      </CardFooter>
    </Card>
  );
}
