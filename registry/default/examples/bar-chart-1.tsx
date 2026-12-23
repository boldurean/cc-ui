import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const orders = [
  { month: 'Jul', laptops: 42 },
  { month: 'Aug', laptops: 31 },
  { month: 'Sep', laptops: 68 },
  { month: 'Oct', laptops: 57 },
  { month: 'Nov', laptops: 74 },
  { month: 'Dec', laptops: 49 },
];

const definition = defineChart({
  marks: [barY(orders, { x: 'month', y: 'laptops', maxThickness: 32, radius: { end: 4 } })],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.3) },
    y: { scale: scaleLinear().domain([0, 80]), grid: true, axis: { ticks: { count: 4 } } },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Month' },
      { channel: 'y', label: 'Laptops' },
    ],
  },
});

export function BarChart1() {
  return <Chart ariaLabel="Ordered laptops by month" definition={definition} height={240} />;
}
