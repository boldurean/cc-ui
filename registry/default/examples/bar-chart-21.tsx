import { barY, defineChart, text } from '@tanstack/charts';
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

const ages = [
  { years: 'New', laptops: 92 },
  { years: '1', laptops: 118 },
  { years: '2', laptops: 104 },
  { years: '3', laptops: 87 },
  { years: '4', laptops: 63 },
  { years: '5+', laptops: 41 },
];
const old = ages.at(-1);

const definition = defineChart({
  marks: [
    barY(ages, {
      x: 'years',
      y: 'laptops',
      fill: ({ years }) => (years === old?.years ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      radius: { end: 4 },
    }),
    decorative(
      text(ages, {
        x: 'years',
        y: 'laptops',
        text: 'laptops',
        dy: -9,
        fontSize: 11,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.26) },
    y: { scale: scaleLinear().domain([0, 118]), axis: false },
  },
  margin: { top: 18 },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'years', label: 'Years' },
      { field: 'laptops', label: 'Laptops' },
    ],
  },
});

export function BarChart21() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Laptops by age</CardTitle>
        <CardDescription>Years since they were bought</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Laptops by age in years. ${old?.laptops} are five years old or more`}
          definition={definition}
          height={150}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>{old?.laptops} are due</CardDescription>
        <Button size="sm" variant="outline">
          Order new ones
        </Button>
      </CardFooter>
    </Card>
  );
}
