import { defineChart, rect, ruleX } from '@tanstack/charts';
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

const goal = 30;
const steps = [
  { from: 0, to: 10, tickets: 42 },
  { from: 10, to: 20, tickets: 68 },
  { from: 20, to: 30, tickets: 51 },
  { from: 30, to: 40, tickets: 19 },
  { from: 40, to: 50, tickets: 11 },
  { from: 50, to: 60, tickets: 6 },
].map((step) => ({ ...step, state: step.to <= goal ? 'In time' : 'Too late' }));
const all = steps.reduce((sum, { tickets }) => sum + tickets, 0);
const inTime = steps.reduce((sum, { to, tickets }) => sum + (to <= goal ? tickets : 0), 0);

const definition = defineChart({
  marks: [
    rect(steps, {
      x1: 'from',
      x2: 'to',
      y1: () => 0,
      y2: 'tickets',
      color: 'state',
      inset: 1,
      radius: 3,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    ruleX([goal], { stroke: 'var(--foreground)', strokeDasharray: '4 3' }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 60]),
      axis: { ticks: { values: [0, 30, 60], format: (minutes) => `${minutes} min` } },
    },
    y: { scale: scaleLinear().domain([0, 80]), grid: true, axis: { ticks: { count: 3 } } },
  },
  color: {
    domain: ['In time', 'Too late'],
    range: ['var(--chart-petrol)', 'var(--chart-orange)'],
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'wait', label: 'Wait', text: ({ datum }) => `${datum.from} to ${datum.to} min` },
      { field: 'tickets', label: 'Tickets' },
    ],
  },
});

export function DistributionChart7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>First answer</CardTitle>
        <CardAction>
          <Badge variant="success">{Math.round((inTime / all) * 100)}% in time</Badge>
        </CardAction>
        <CardDescription>Our goal is {goal} minutes</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`How long ${all} tickets waited. ${inTime} had an answer within ${goal} minutes`}
          definition={definition}
          height={170}
          initialWidth={286}
        />
      </CardPanel>
    </Card>
  );
}
