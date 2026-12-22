import { areaY, defineChart } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const devices = {
  Laptops: [48, 40, 52, 61, 50, 58],
  Phones: [44, 46, 38, 45, 57, 42],
};
const rows = Object.entries(devices).flatMap(([kind, counts]) =>
  counts.map((count, index) => ({ kind, count, month: months.at(index) ?? '' }))
);
const color = {
  domain: ['Laptops', 'Phones'],
  range: ['var(--chart-petrol)', 'var(--chart-orange)'],
};
const scalesTo = (top: number) => ({
  x: { scale: () => scalePoint<string>().domain(months) },
  y: { scale: scaleLinear().domain([0, top]), grid: true, axis: { ticks: { count: 3 } } },
});

const laidOver = defineChart({
  marks: [
    areaY(rows, { x: 'month', y1: 0, y2: 'count', z: 'kind', color: 'kind', fillOpacity: 1 }),
  ],
  scales: scalesTo(75),
  color,
  ...still,
});
const stacked = defineChart({
  marks: [areaY(rows, { x: 'month', y: 'count', color: 'kind', fillOpacity: 1 })],
  scales: scalesTo(120),
  color,
  ...still,
});

export const LaidOverAreas = () => (
  <Chart
    ariaLabel="One area hides the other"
    className="w-full"
    definition={laidOver}
    height={180}
  />
);
export const StackedAreas = () => (
  <Chart
    ariaLabel="Two areas on top of each other"
    className="w-full"
    definition={stacked}
    height={180}
  />
);
