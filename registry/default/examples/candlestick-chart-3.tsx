import { barY, defineChart, link } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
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

const days = [
  { day: 'Mon', first: 96, high: 98, low: 92, last: 93 },
  { day: 'Tue', first: 93, high: 94, low: 88, last: 89 },
  { day: 'Wed', first: 89, high: 92, low: 87, last: 91 },
  { day: 'Thu', first: 91, high: 91.5, low: 84, last: 85 },
  { day: 'Fri', first: 85, high: 87, low: 81, last: 82 },
];
// A price that went up is a hollow box, so nobody has to tell green from orange.
const rises = ({ first, last }: (typeof days)[number]) => last >= first;
const colorOf = (price: (typeof days)[number]) =>
  rises(price) ? 'var(--chart-teal)' : 'var(--chart-orange)';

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
      maxThickness: 18,
      radius: 2,
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.3) },
    y: {
      scale: scaleLinear().domain([78, 100]),
      grid: true,
      axis: { ticks: { values: [80, 90, 100], format: (price) => `€${price}` } },
    },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day' },
      { id: 'first', label: 'First', text: ({ datum }) => `€${datum.first}` },
      { id: 'high', label: 'Highest', text: ({ datum }) => `€${datum.high}` },
      { id: 'low', label: 'Lowest', text: ({ datum }) => `€${datum.low}` },
      { id: 'last', label: 'Last', text: ({ datum }) => `€${datum.last}` },
    ],
  },
});

export function CandlestickChart3() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>SSD, 960 GB</CardTitle>
        <CardAction>
          <Badge variant="success">−15%</Badge>
        </CardAction>
        <CardDescription>Last week</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Price of a disk on five days. It fell from 96 to 82 euros"
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>€82, a good time to buy</CardDescription>
        <Button size="sm" variant="outline">
          Order
        </Button>
      </CardFooter>
    </Card>
  );
}
