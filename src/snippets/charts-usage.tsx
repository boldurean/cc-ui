import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const orders = [
  { month: 'Oct', laptops: 57 },
  { month: 'Nov', laptops: 74 },
  { month: 'Dec', laptops: 49 },
];

const definition = defineChart({
  marks: [barY(orders, { x: 'month', y: 'laptops', radius: { end: 4 } })],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.3) },
    y: { scale: scaleLinear, grid: true },
  },
  focus: 'group-x',
  tooltip,
});

export const Orders = () => (
  <Chart ariaLabel="Ordered laptops by month" definition={definition} height={240} />
);
