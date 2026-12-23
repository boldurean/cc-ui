import { areaY, defineChart, dot, lineY, text } from '@tanstack/charts';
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

const people = [4, 38, 96, 142, 168, 161, 120, 134, 149, 131, 84, 30, 6].map((count, index) => ({
  hour: 7 + index,
  count,
}));
const most = Math.max(...people.map(({ count }) => count));
const peak = people.filter(({ count }) => count === most);
const peakHour = peak.at(0)?.hour;

const definition = defineChart({
  marks: [
    decorative(
      areaY(people, { x: 'hour', y: 'count', fill: 'var(--chart-petrol)', fillOpacity: 0.14 })
    ),
    lineY(people, { x: 'hour', y: 'count', stroke: 'var(--chart-petrol)' }),
    decorative(dot(peak, { x: 'hour', y: 'count', r: 4.5, fill: 'var(--chart-petrol)' })),
    decorative(
      text(peak, { x: 'hour', y: 'count', text: 'count', dy: -14, fontSize: 12, fontWeight: 600 })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([7, 19]),
      axis: { ticks: { values: [7, 11, 15, 19], format: (hour) => `${hour}:00` } },
    },
    y: {
      scale: scaleLinear().domain([0, 200]),
      grid: true,
      axis: { ticks: { values: [0, 100, 200] } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'time', label: 'Time', text: ({ datum }) => `${datum.hour}:00` },
      { field: 'count', label: 'People' },
    ],
  },
});

export function AreaChart10() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>People in the office</CardTitle>
        <CardDescription>Dublin, yesterday</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`People in the office by hour. The most were there at ${peakHour}:00, ${most} of them`}
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Most people are there at {peakHour}:00
      </CardFooter>
    </Card>
  );
}
