import { defineChart, dot, lineY, text } from '@tanstack/charts';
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

const prices = [
  755, 740, 645, 635, 630, 655, 610, 500, 580, 530, 460, 500, 415, 420, 360, 400, 355, 350, 305,
  255, 265, 270, 195, 205, 225, 285, 240, 175, 185, 145, 185, 230, 215, 150,
];
const sold = prices.map((price, index) => ({
  name: 'Sold this month',
  age: Math.round(4 + index * 1.6) / 10,
  price,
}));

const worth = (age: number) => 860 * Math.exp(-0.31 * age);
const line = Array.from({ length: 13 }, (_, half) => ({ age: half / 2, price: worth(half / 2) }));
const yours = [{ name: 'Yours', age: 3, price: 340 }];
const lost = Math.round((worth(3) - worth(4)) / 10) * 10;
const euros = (price: number) => `€${price.toLocaleString('en')}`;

const definition = defineChart({
  marks: [
    dot(sold, { x: 'age', y: 'price', key: 'age', r: 3.5, fill: 'var(--chart-soft)' }),
    decorative(lineY(line, { x: 'age', y: 'price', stroke: 'var(--chart-petrol)' })),
    dot(yours, { x: 'age', y: 'price', key: 'name', r: 6.5, fill: 'var(--chart-orange)' }),
    decorative(
      text(yours, {
        x: 'age',
        y: 'price',
        text: 'name',
        anchor: 'start',
        dx: 8,
        dy: -14,
        fontSize: 12,
        fontWeight: 600,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 6]),
      axis: {
        ticks: { values: [0, 2, 4, 6], format: (age) => (age === 6 ? '6 years' : `${age}`) },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 1000]),
      grid: true,
      axis: { ticks: { values: [0, 500, 1000], format: euros } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'name', label: 'Laptop' },
      { id: 'age', label: 'Age', text: ({ datum }) => `${datum.age} years` },
      { id: 'price', label: 'Price', text: ({ datum }) => euros(datum.price) },
    ],
  },
});

export function ScatterChart11() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Your laptop is worth about €340</CardTitle>
        <CardDescription>Prices of {sold.length} used ones, by age</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Prices of used laptops by age. Yours is three years old and worth 340 euros"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        It loses about €{lost} in the next year
      </CardFooter>
    </Card>
  );
}
