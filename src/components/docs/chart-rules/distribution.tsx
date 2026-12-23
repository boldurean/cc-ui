import { binX, defineChart, rect } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const minutes = [
  3, 5, 6, 8, 9, 11, 12, 12, 13, 14, 15, 16, 16, 17, 18, 18, 19, 21, 22, 22, 23, 24, 24, 25, 26, 27,
  28, 29, 31, 32, 33, 34, 36, 37, 39, 41, 43, 44, 47, 49, 52, 56, 58, 63, 71, 78,
];

const stepsOf = (size: number, top: number) =>
  defineChart({
    marks: [
      rect(
        binX(minutes, {
          value: (minute) => minute,
          thresholds: Array.from({ length: 80 / size + 1 }, (_, index) => index * size),
          outputs: { tickets: { reduce: 'count' } },
        }),
        {
          x1: 'x1',
          x2: 'x2',
          y1: () => 0,
          y2: 'tickets',
          inset: 1,
          radius: 3,
          fill: 'var(--chart-petrol)',
        }
      ),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 80]),
        axis: { ticks: { values: [0, 40, 80], format: (minute) => `${minute} min` } },
      },
      y: { scale: scaleLinear().domain([0, top]), grid: true, axis: { ticks: { count: 3 } } },
    },
    ...still,
  });
const twoSteps = stepsOf(40, 40);
const eightSteps = stepsOf(10, 15);

export const TwoSteps = () => (
  <Chart
    ariaLabel="Two wide steps that hide the shape"
    className="w-full"
    definition={twoSteps}
    height={180}
  />
);
export const EightSteps = () => (
  <Chart
    ariaLabel="Eight steps of ten minutes"
    className="w-full"
    definition={eightSteps}
    height={180}
  />
);
