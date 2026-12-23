import { barX, defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tickX } from '@tanstack/charts/tick';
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

const halls = [
  { hall: 'Hall 1', now: 41, limit: 45 },
  { hall: 'Hall 2', now: 28, limit: 45 },
  { hall: 'Hall 3', now: 33, limit: 30 },
  { hall: 'Hall 4', now: 12, limit: 30 },
];

const definition = defineChart({
  marks: [
    decorative(
      barX(halls, {
        x: 'limit',
        y: 'hall',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.1,
        maxThickness: 20,
        radius: 4,
      })
    ),
    barX(halls, {
      x: 'now',
      y: 'hall',
      fill: ({ now, limit }) => (now > limit ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      maxThickness: 8,
      radius: 3,
    }),
    decorative(
      tickX(halls, {
        x: 'limit',
        y: 'hall',
        key: 'hall',
        stroke: 'var(--foreground)',
        strokeWidth: 2,
        length: 24,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 50]),
      axis: { ticks: { values: [0, 25, 50], format: (power) => `${power} kW` } },
    },
    y: { scale: () => scaleBand<string>().padding(0.3) },
  },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'hall', label: 'Hall' },
      { id: 'now', label: 'Now', text: ({ datum }) => `${datum.now} kW` },
      { id: 'limit', label: 'Limit', text: ({ datum }) => `${datum.limit} kW` },
    ],
  },
});

export function BarChart26() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Power in the halls</CardTitle>
        <CardAction>
          <Badge variant="warning">Too much</Badge>
        </CardAction>
        <CardDescription>Hall 3 is 3 kW over its limit</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Power of four halls against their limits. Hall 3 uses 33 of 30 kW"
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
    </Card>
  );
}
