import { defineChart, dot, groupBy, median, normalize } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { violinY } from '@tanstack/charts/violin';
import { Chart } from '@/registry/default/ui/charts';

const hours = {
  Hardware: [9, 14, 18, 21, 24, 26, 29, 31, 33, 36, 41, 47, 58, 92],
  Network: [3, 5, 7, 9, 11, 12, 14, 16, 18, 21, 25, 31, 38, 44],
  Accounts: [1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14, 19, 36],
  Printers: [6, 11, 15, 19, 27, 34, 38, 43, 49, 52, 57, 61, 66, 74],
};

// Each ticket is a small hill. Where many hills stand together, the shape is wide.
const steps = Array.from({ length: 51 }, (_, index) => index * 2);
const hill = (distance: number) => Math.exp(-(distance ** 2) / 72);
const shapes = normalize(
  Object.entries(hours).flatMap(([topic, values]) =>
    steps.map((hour) => ({
      topic,
      hour,
      tickets: values.reduce((sum, spent) => sum + hill(hour - spent), 0),
    }))
  ),
  { value: 'tickets', by: 'topic', basis: 'max', as: 'width' }
);
// Half of the tickets are closed before this point, half after it.
const middles = groupBy(
  Object.entries(hours).flatMap(([topic, values]) => values.map((spent) => ({ topic, spent }))),
  { by: 'topic', outputs: { middle: { value: 'spent', reduce: median } } }
);

const definition = defineChart({
  marks: [
    decorative(
      violinY(shapes, {
        x: 'topic',
        y: 'hour',
        width: 'width',
        span: 0.7,
        fill: 'var(--chart-soft)',
        stroke: 'var(--chart-petrol)',
        strokeWidth: 1.5,
      })
    ),
    dot(middles, { x: 'topic', y: 'middle', key: 'topic', r: 4 }),
  ],
  scales: {
    x: { scale: scaleBand },
    y: {
      scale: scaleLinear().domain([0, 100]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value} h` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { field: 'topic', label: 'Topic' },
      { id: 'middle', label: 'Middle', text: ({ datum }) => `${datum.middle} h` },
    ],
  },
});

export function DistributionChart5() {
  return (
    <Chart
      ariaLabel="How the hours until a ticket is closed spread, by topic"
      definition={definition}
      height={280}
    />
  );
}
