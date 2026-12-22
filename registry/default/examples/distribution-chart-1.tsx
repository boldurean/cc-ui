import { binX, defineChart, rect } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const minutes = [
  3, 5, 6, 8, 9, 11, 12, 12, 13, 14, 15, 16, 16, 17, 18, 18, 19, 21, 22, 22, 23, 24, 24, 25, 26, 27,
  28, 29, 31, 32, 33, 34, 36, 37, 39, 41, 43, 44, 47, 49, 52, 56, 58, 63, 71, 78,
];

const groups = binX(minutes, {
  value: (minute) => minute,
  thresholds: [0, 10, 20, 30, 40, 50, 60, 70, 80],
  outputs: { tickets: { reduce: 'count' } },
});

const definition = defineChart({
  marks: [
    rect(groups, {
      x1: 'x1',
      x2: 'x2',
      y1: () => 0,
      y2: 'tickets',
      inset: 1,
      radius: 3,
      fill: 'var(--chart-petrol)',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
  ],
  scales: {
    x: { scale: scaleLinear, axis: { ticks: { format: (value) => `${value} min` } } },
    y: { scale: scaleLinear().domain([0, 15]), grid: true, axis: { ticks: { count: 3 } } },
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'wait', label: 'Wait', text: ({ datum }) => `${datum.x1} to ${datum.x2} min` },
      { field: 'tickets', label: 'Tickets' },
    ],
  },
});

export function DistributionChart1() {
  return (
    <Chart
      ariaLabel="How long tickets wait for a first answer"
      definition={definition}
      height={240}
    />
  );
}
