import { defineChart, normalize } from '@tanstack/charts';
import { ridgelineY } from '@tanstack/charts/ridgeline';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const hours = {
  Hardware: [9, 14, 18, 21, 24, 26, 29, 31, 33, 36, 41, 47, 58, 92],
  Network: [3, 5, 7, 9, 11, 12, 14, 16, 18, 21, 25, 31, 38, 44],
  Accounts: [1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14, 19, 36],
  Printers: [6, 11, 15, 19, 27, 34, 38, 43, 49, 52, 57, 61, 66, 74],
};

// Each ticket is a small hill. Where many hills stand together, the shape is high.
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
  { value: 'tickets', by: 'topic', basis: 'max', as: 'height' }
);

const definition = defineChart({
  marks: [
    ridgelineY(shapes, {
      x: 'hour',
      y: 'topic',
      height: 'height',
      overlap: 0.6,
      fill: 'var(--chart-petrol)',
      fillOpacity: 0.24,
      stroke: 'var(--chart-petrol)',
      strokeWidth: 1.5,
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 100]),
      axis: { ticks: { count: 5, format: (value) => `${value} h` } },
    },
    y: { scale: scaleBand },
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'topic', label: 'Topic' },
      { field: 'hour', label: 'Hours' },
    ],
  },
});

export function DistributionChart6() {
  return (
    <Chart
      ariaLabel="How the hours until a ticket is closed spread, by topic"
      definition={definition}
      height={280}
    />
  );
}
