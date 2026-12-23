import { barX, defineChart, ruleX, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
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

const reorderAt = 20;
const stock = [
  { part: 'Patch cable', count: 84 },
  { part: 'Docking station', count: 46 },
  { part: 'Rail kit, 1U', count: 31 },
  { part: 'SSD, 960 GB', count: 18 },
  { part: 'Memory, 32 GB', count: 6 },
];
const low = stock.filter(({ count }) => count < reorderAt);

const definition = defineChart({
  marks: [
    barX(stock, {
      x: 'count',
      y: 'part',
      fill: ({ count }) => (count < reorderAt ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      maxThickness: 14,
      radius: { end: 3 },
    }),
    ruleX([reorderAt], { stroke: 'var(--muted-foreground)', strokeDasharray: '3 3' }),
    decorative(
      text(stock, {
        x: 'count',
        y: 'part',
        text: 'count',
        key: 'part',
        anchor: 'start',
        dx: 8,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 90]), axis: false },
    y: { scale: scaleBand },
  },
  margin: { left: 98 },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'y', label: 'Part' },
      { channel: 'x', label: 'In stock' },
    ],
  },
});

export function BarChart14() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Parts in stock</CardTitle>
        <CardDescription>The line stands at {reorderAt}, time to order</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Parts in stock. Disks and memory are below 20"
          definition={definition}
          height={176}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Order {low.length} parts
        </Button>
      </CardFooter>
    </Card>
  );
}
