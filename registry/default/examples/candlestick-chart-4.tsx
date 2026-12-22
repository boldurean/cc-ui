import { barY, defineChart, lineY, link } from '@tanstack/charts';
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

const span = 5;
// The first, the highest, the lowest and the last price of each day.
const prices = [
  [58, 61.1, 55.7, 60.9],
  [60.9, 62.9, 59.2, 59.4],
  [59.4, 63.6, 59, 63.6],
  [63.6, 66.7, 62.3, 66.5],
  [66.5, 67, 64.3, 66.8],
  [66.8, 71.9, 65.9, 70.5],
  [70.5, 71.3, 69.1, 70.7],
  [70.7, 73.4, 68.9, 72.4],
  [72.4, 73.2, 69.6, 71.9],
  [71.9, 75.3, 71.4, 74.4],
  [74.4, 76.7, 72.8, 75.5],
  [75.5, 77.7, 75.4, 77.3],
  [77.3, 77.5, 77.2, 77.4],
  [77.4, 77.9, 74.4, 75.6],
  [75.6, 77.1, 74, 75.1],
  [75.1, 76.2, 74, 75.8],
].map(([first = 0, high = 0, low = 0, last = 0], index) => ({
  day: `Dec ${index + 1}`,
  first,
  high,
  low,
  last,
}));
const meanOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const days = prices.map((price, index) => ({
  ...price,
  mean: meanOf(prices.slice(Math.max(0, index - span + 1), index + 1).map(({ last }) => last)),
}));

// A price that went up is a hollow box, so nobody has to tell green from orange.
const rises = ({ first, last }: (typeof days)[number]) => last >= first;
const colorOf = (price: (typeof days)[number]) =>
  rises(price) ? 'var(--chart-teal)' : 'var(--chart-orange)';
const euros = (price: number) => `€${price.toFixed(2)}`;

const definition = defineChart({
  marks: [
    decorative(
      link(days, { x1: 'day', x2: 'day', y1: 'low', y2: 'high', key: 'day', stroke: colorOf })
    ),
    barY(days, {
      x: 'day',
      y1: 'first',
      y2: 'last',
      fill: (price) => (rises(price) ? 'var(--background)' : colorOf(price)),
      stroke: colorOf,
      strokeWidth: 1.5,
      maxThickness: 9,
      radius: 2,
    }),
    decorative(lineY(days, { x: 'day', y: 'mean', stroke: 'var(--chart-petrol)', strokeWidth: 2 })),
  ],
  scales: {
    x: {
      scale: () => scaleBand<string>().padding(0.3),
      axis: { ticks: { values: ['Dec 1', 'Dec 8', 'Dec 16'] } },
    },
    y: {
      scale: scaleLinear().domain([50, 80]),
      grid: true,
      axis: { ticks: { values: [50, 60, 70, 80], format: (price) => `€${price}` } },
    },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day' },
      { id: 'last', label: 'Last price', text: ({ datum }) => euros(datum.last) },
      { id: 'mean', label: 'Mean', text: ({ datum }) => euros(datum.mean) },
    ],
  },
});

export function CandlestickChart4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Toner for PRN-06</CardTitle>
        <CardDescription>Price in December</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Price of toner on 16 days in December. It went from 58 to 76 euros"
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="gap-2 px-5 pb-3 text-muted-foreground text-sm">
        <span aria-hidden="true" className="h-0.5 w-3 rounded-full bg-(--chart-petrol)" />
        Mean of the last {span} days
      </CardFooter>
    </Card>
  );
}
