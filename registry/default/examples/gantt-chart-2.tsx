import { defineChart, dot, link, tickX } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const guesses = [
  { task: 'New laptop', low: 2, likely: 3, high: 6 },
  { task: 'New server', low: 9, likely: 14, high: 24 },
  { task: 'Move of a team', low: 5, likely: 8, high: 12 },
  { task: 'New Wi-Fi', low: 12, likely: 16, high: 21 },
];
const line = { stroke: 'var(--chart-petrol)', strokeWidth: 1.5 };

const definition = defineChart({
  marks: [
    decorative(
      link(guesses, { x1: 'low', x2: 'high', y1: 'task', y2: 'task', key: 'task', ...line })
    ),
    decorative(tickX(guesses, { x: 'low', y: 'task', key: 'task', inset: 14, ...line })),
    decorative(tickX(guesses, { x: 'high', y: 'task', key: 'task', inset: 14, ...line })),
    dot(guesses, { x: 'likely', y: 'task', key: 'task', r: 5 }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 25]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value} days` } },
    },
    y: { scale: scaleBand },
  },
  focus: 'group-y',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'y', label: 'Task' },
      { id: 'low', label: 'At best', text: ({ datum }) => `${datum.low} days` },
      { id: 'likely', label: 'Likely', text: ({ datum }) => `${datum.likely} days` },
      { id: 'high', label: 'At worst', text: ({ datum }) => `${datum.high} days` },
    ],
  },
});

export function GanttChart2() {
  return (
    <Chart
      ariaLabel="Days each task takes, at best, likely and at worst"
      definition={definition}
      height={240}
    />
  );
}
