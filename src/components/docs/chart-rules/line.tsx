import { defineChart, lineY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const load = {
  'RK-01': [42, 51, 48, 63, 71],
  'RK-02': [55, 47, 60, 52, 58],
  'RK-03': [38, 56, 41, 59, 49],
  'RK-04': [61, 44, 53, 46, 64],
  'RK-05': [47, 62, 57, 40, 53],
};
const points = Object.entries(load).flatMap(([site, shares]) =>
  shares.map((share, index) => ({ site, share, day: days.at(index) ?? '' }))
);
const scales = {
  x: { scale: () => scalePoint<string>().domain(days) },
  y: { scale: scaleLinear().domain([30, 80]), grid: true, axis: { ticks: { count: 3 } } },
};
const manyLines = defineChart({
  marks: [lineY(points, { x: 'day', y: 'share', color: 'site' })],
  scales,
  ...still,
});
const oneLine = defineChart({
  marks: [
    lineY(
      points.filter(({ site }) => site !== 'RK-01'),
      { x: 'day', y: 'share', z: 'site', stroke: 'var(--chart-gray)', strokeOpacity: 0.4 }
    ),
    lineY(
      points.filter(({ site }) => site === 'RK-01'),
      { x: 'day', y: 'share', stroke: 'var(--chart-petrol)', strokeWidth: 2.5 }
    ),
  ],
  scales,
  ...still,
});

export const ManyLines = () => (
  <Chart
    ariaLabel="Five lines in five colors"
    className="w-full"
    definition={manyLines}
    height={180}
  />
);
export const OneLine = () => (
  <Chart
    ariaLabel="One strong line and four gray ones"
    className="w-full"
    definition={oneLine}
    height={180}
  />
);
