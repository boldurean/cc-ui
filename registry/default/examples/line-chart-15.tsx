import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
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

const measured = [100, 91, 80, 69, 57, 46, 34].map((charge, index) => ({
  hour: 8 + index,
  charge,
}));
const now = measured.slice(-1);
const expected = [
  ...now,
  { hour: 15, charge: 23 },
  { hour: 16, charge: 11 },
  { hour: 17, charge: 0 },
];

const definition = defineChart({
  marks: [
    decorative(
      areaY(measured, {
        x: 'hour',
        y: 'charge',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.12,
      })
    ),
    lineY(measured, { x: 'hour', y: 'charge', stroke: 'var(--chart-petrol)' }),
    lineY(expected, {
      x: 'hour',
      y: 'charge',
      stroke: 'var(--chart-orange)',
      strokeDasharray: '4 4',
      lineCap: 'butt',
    }),
    decorative(dot(now, { x: 'hour', y: 'charge', r: 4.5, fill: 'var(--chart-petrol)' })),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([8, 17]),
      axis: { ticks: { values: [8, 14, 17], format: (hour) => `${hour}:00` } },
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
      { id: 'time', label: 'Time', text: ({ datum }) => `${datum.hour}:00` },
      { id: 'charge', label: 'Battery', text: ({ datum }) => `${datum.charge}%` },
    ],
  },
});

export function LineChart15() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Battery</CardTitle>
        <CardDescription>{now.at(0)?.charge}%, lasts until about 17:00</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Battery of the laptop since 8:00. It has 34% at 14:00 and is empty at about 17:00"
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        On battery since 8:00
      </CardFooter>
    </Card>
  );
}
