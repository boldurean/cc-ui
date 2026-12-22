import { defineChart, rect } from '@tanstack/charts';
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

const today = 3;
const repairs = [3, 6, 9, 5, 3, 2, 1, 0, 1].map((laptops, index) => ({
  day: index + 1,
  laptops,
  state: index + 1 === today ? 'Today' : 'Other days',
}));
const all = repairs.reduce((sum, { laptops }) => sum + laptops, 0);

const definition = defineChart({
  marks: [
    rect(repairs, {
      x1: ({ day }) => day - 0.5,
      x2: ({ day }) => day + 0.5,
      y1: () => 0,
      y2: 'laptops',
      key: 'day',
      color: 'state',
      inset: 1,
      radius: 3,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0.5, 9.5]),
      axis: {
        ticks: { values: [1, 3, 5, 7, 9], format: (day) => (day === 1 ? '1 day' : `${day}`) },
      },
    },
    y: { scale: scaleLinear().domain([0, 10]), axis: false },
  },
  color: {
    domain: ['Other days', 'Today'],
    range: ['var(--chart-soft)', 'var(--chart-petrol)'],
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'day', label: 'Back on day' },
      { field: 'laptops', label: 'Laptops' },
    ],
  },
});

export function DistributionChart11() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Your laptop is in repair</CardTitle>
        <CardDescription>Day {today}. Most laptops are back today.</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`How many days the last ${all} repairs took. Most took three days, the longest nine`}
          definition={definition}
          height={140}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        The last {all} repairs, by days
      </CardFooter>
    </Card>
  );
}
