import { defineChart } from '@tanstack/charts';
import { boxY } from '@tanstack/charts/box';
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

const minutes = {
  'By hand': [38, 41, 44, 47, 49, 52, 55, 58, 61, 66, 72, 95],
  'With the script': [9, 10, 11, 12, 12, 13, 14, 15, 16, 18, 21, 34],
};
const setups = Object.entries(minutes).flatMap(([way, values]) =>
  values.map((spent, index) => ({ id: `${way} ${index + 1}`, way, spent }))
);

const definition = defineChart({
  marks: [
    boxY(setups, {
      x: 'way',
      y: 'spent',
      key: 'id',
      fill: 'var(--chart-soft)',
      stroke: 'var(--chart-petrol)',
      strokeWidth: 1.5,
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.6) },
    y: {
      scale: scaleLinear().domain([0, 100]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${value} min` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Way' },
      {
        id: 'middle',
        label: 'Middle',
        text: ({ datum }) => (datum.kind === 'summary' ? `${datum.median} min` : null),
      },
      {
        id: 'odd',
        label: 'Odd one',
        text: ({ datum }) => (datum.kind === 'outlier' ? `${datum.value} min` : null),
      },
    ],
  },
});

export function DistributionChart8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Set up a new laptop</CardTitle>
        <CardDescription>12 laptops each way</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Minutes to set up a laptop, by hand and with the script"
          definition={definition}
          height={170}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        The script saves about 40 minutes each time
      </CardFooter>
    </Card>
  );
}
