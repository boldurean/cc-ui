import { barY, defineChart } from '@tanstack/charts';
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

// The size of every backup, in GB. The first one is from December 8.
const nights = [41, 42, 42, 43, 9, 44, 44, 45, 45, 46, 46, 47, 47, 48].map((size, index) => ({
  size,
  night: `December ${index + 8}`,
  done: size > 20,
}));
const broken = nights.find(({ done }) => !done)?.night;

const definition = defineChart({
  marks: [
    barY(nights, {
      x: 'night',
      y: 'size',
      fill: ({ done }) => (done ? 'var(--chart-petrol)' : 'var(--chart-orange)'),
      maxThickness: 14,
      radius: { end: 3 },
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.25), axis: false },
    y: { scale: scaleLinear().domain([0, 50]), axis: false },
  },
  margin: 0,
  focus: 'nearest-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'night', label: 'Night', text: ({ datum }) => datum.night },
      { id: 'size', label: 'Size', text: ({ datum }) => `${datum.size} GB` },
      { id: 'state', label: 'State', text: ({ datum }) => (datum.done ? 'Done' : 'Not finished') },
    ],
  },
});

export function Sparkline6() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Backup of SRV-05</CardTitle>
        <CardDescription>Last {nights.length} nights</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Size of ${nights.length} backups. The one of ${broken} did not finish`}
          definition={definition}
          height={72}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>{broken} did not finish</CardDescription>
        <Button size="sm" variant="outline">
          Read why
        </Button>
      </CardFooter>
    </Card>
  );
}
