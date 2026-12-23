import { colorLegend, colorLegendItems, defineChart, dot, link } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const hours = [
  { task: 'New laptop', before: 46, after: 21 },
  { task: 'New account', before: 18, after: 4 },
  { task: 'VPN access', before: 27, after: 9 },
  { task: 'Broken screen', before: 72, after: 51 },
  { task: 'Move of a desk', before: 34, after: 38 },
];
const ends = hours.flatMap(({ task, before, after }) => [
  { task, year: '2025', hours: before },
  { task, year: '2026', hours: after },
]);

const definition = defineChart({
  marks: [
    decorative(
      link(hours, {
        x1: 'before',
        x2: 'after',
        y1: 'task',
        y2: 'task',
        key: 'task',
        stroke: 'var(--chart-soft)',
        strokeWidth: 3,
      })
    ),
    dot(ends, { x: 'hours', y: 'task', z: 'year', color: 'year', key: 'task', r: 5 }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 80]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${value} h` } },
    },
    y: { scale: scaleBand },
  },
  color: {
    domain: ['2025', '2026'],
    range: ['var(--chart-gray)', 'var(--chart-petrol)'],
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  focus: 'group-y',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'y', label: 'Task' },
      { channel: 'x', text: ({ xValue }) => `${xValue} h` },
    ],
  },
});

export function BarChart8() {
  return (
    <Chart
      ariaLabel="Hours until a task is done, in 2025 and 2026"
      definition={definition}
      height={260}
    />
  );
}
