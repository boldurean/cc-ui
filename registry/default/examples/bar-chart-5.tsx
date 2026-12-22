import { barY, colorLegend, colorLegendItems, defineChart, stack } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const weeks = ['Week 47', 'Week 48', 'Week 49', 'Week 50', 'Week 51'];
const moves = {
  Received: [34, 28, 41, 52, 37],
  'Put on a shelf': [29, 33, 31, 44, 40],
  Sent: [18, 24, 22, 31, 28],
};
const work = Object.entries(moves).flatMap(([move, counts]) =>
  counts.map((parts, index) => ({ move, parts, week: weeks.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    barY(work, {
      x: 'week',
      y: 'parts',
      color: 'move',
      layout: stack({ offset: 'normalize' }),
      maxThickness: 32,
      radius: { end: 4 },
      stroke: 'var(--background)',
      strokeWidth: 1,
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.3) },
    y: {
      scale: scaleLinear().domain([0, 1]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${Math.round(value * 100)}%` } },
    },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      {
        channel: 'y',
        text: ({ datum, y1Value, y2Value }) =>
          `${Math.round((Number(y2Value) - Number(y1Value)) * 100)}% (${datum.parts} parts)`,
      },
    ],
  },
});

export function BarChart5() {
  return (
    <Chart ariaLabel="Share of each kind of move by week" definition={definition} height={260} />
  );
}
