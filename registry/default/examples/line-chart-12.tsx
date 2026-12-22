import { defineChart, dot, lineY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const now = 26;
const empty = 45;
const left = 42;
const start = 14 * 60 + 20;
const clock = (minute: number) =>
  `${Math.floor((start + minute) / 60)}:${String((start + minute) % 60).padStart(2, '0')}`;

const measured = Array.from({ length: now / 2 + 1 }, (_, step) => ({
  minute: step * 2,
  charge: Math.round(100 - ((100 - left) * step * 2) / now),
}));
const expected = Array.from({ length: empty - now + 1 }, (_, step) => ({
  minute: now + step,
  charge: Math.round(left - (left * step) / (empty - now)),
}));

const definition = defineChart({
  marks: [
    lineY(measured, { x: 'minute', y: 'charge', stroke: 'var(--chart-petrol)' }),
    lineY(expected, {
      x: 'minute',
      y: 'charge',
      stroke: 'var(--chart-orange)',
      strokeDasharray: '4 4',
      lineCap: 'butt',
    }),
    decorative(
      dot(measured.slice(-1), { x: 'minute', y: 'charge', r: 4.5, fill: 'var(--chart-petrol)' })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, empty]),
      axis: {
        ticks: {
          values: [0, now, empty],
          format: (minute) => (minute === now ? 'Now' : clock(minute)),
        },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 100]),
      grid: true,
      axis: { ticks: { values: [0, 50, 100], format: (charge) => `${charge}%` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'time', label: 'Time', text: ({ datum }) => clock(datum.minute) },
      { id: 'charge', label: 'Battery', text: ({ datum }) => `${datum.charge}%` },
    ],
  },
});

export function LineChart12() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>UPS-02 on battery</CardTitle>
        <CardAction>
          <Badge variant="warning">{empty - now} min left</Badge>
        </CardAction>
        <CardDescription>The power is out since {clock(0)}</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Battery of UPS-02. It has ${left}% now and is empty at ${clock(empty)}`}
          definition={definition}
          height={150}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Shut down servers
        </Button>
      </CardFooter>
    </Card>
  );
}
