import { barY, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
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

const parcels = [
  { day: 'Mon', count: 6, state: 'Here' },
  { day: 'Tue', count: 9, state: 'Here' },
  { day: 'Wed', count: 3, state: 'On its way' },
  { day: 'Thu', count: 5, state: 'On its way' },
  { day: 'Fri', count: 2, state: 'On its way' },
];
const here = parcels.filter(({ state }) => state === 'Here');
const coming = parcels.filter(({ state }) => state !== 'Here');
const sumOf = (days: typeof parcels) => days.reduce((sum, { count }) => sum + count, 0);

const definition = defineChart({
  marks: [
    barY(here, { x: 'day', y: 'count', fill: 'var(--chart-petrol)', radius: 4 }),
    barY(coming, {
      x: 'day',
      y: 'count',
      fill: 'var(--chart-petrol)',
      fillOpacity: 0.08,
      stroke: 'var(--chart-soft)',
      strokeWidth: 1.5,
      radius: 4,
    }),
    decorative(
      text(parcels, { x: 'day', y: 'count', text: 'count', dy: -9, fontSize: 11, fontWeight: 500 })
    ),
  ],
  scales: {
    x: {
      scale: () =>
        scaleBand<string>()
          .domain(parcels.map(({ day }) => day))
          .padding(0.3),
    },
    y: { scale: scaleLinear().domain([0, 9]), axis: false },
  },
  margin: { top: 18 },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'day', label: 'Day' },
      { field: 'count', label: 'Parcels' },
      { field: 'state', label: 'State' },
    ],
  },
});

export function BarChart22() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Parcels this week</CardTitle>
        <CardDescription>
          {sumOf(here)} are here, {sumOf(coming)} are on their way
        </CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Parcels by day. Monday and Tuesday are here, the other days are on their way"
          definition={definition}
          height={150}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Pale bars are not here yet
      </CardFooter>
    </Card>
  );
}
