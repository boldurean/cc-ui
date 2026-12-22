import { barX, colorLegend, colorLegendItems, defineChart, ruleX, stack } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const answers = ['Bad', 'Rather bad', 'So-so', 'Rather good', 'Good'];
const colors = [
  'var(--chart-orange)',
  'color-mix(in oklab, var(--chart-orange) 45%, var(--background))',
  'color-mix(in oklab, var(--chart-gray) 45%, var(--background))',
  'color-mix(in oklab, var(--chart-petrol) 45%, var(--background))',
  'var(--chart-petrol)',
];
const votes = {
  'Help desk': [4, 9, 14, 38, 35],
  'Meeting rooms': [18, 24, 21, 26, 11],
  Laptops: [6, 13, 18, 41, 22],
  'Home office': [11, 17, 26, 29, 17],
};
const survey = Object.entries(votes).flatMap(([topic, shares]) =>
  shares.map((share, index) => ({ topic, share, answer: answers.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    barX(survey, {
      x: 'share',
      y: 'topic',
      z: 'answer',
      color: 'answer',
      // So-so stands in the middle, bad goes to the left and good to the right.
      layout: stack({ order: answers, anchor: { series: 'So-so', fraction: 0.5 } }),
      maxThickness: 24,
      stroke: 'var(--background)',
      strokeWidth: 1,
    }),
    decorative(ruleX([0], { stroke: 'var(--border)' })),
  ],
  scales: {
    x: { scale: scaleLinear, axis: { ticks: { format: (value) => `${Math.abs(value)}%` } } },
    y: { scale: () => scaleBand<string>().padding(0.2) },
  },
  color: {
    domain: answers,
    range: colors,
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'topic', label: 'Topic' },
      { id: 'share', label: 'Share', text: ({ datum }) => `${datum.share}%` },
    ],
  },
});

export function BarChart6() {
  return (
    <Chart
      ariaLabel="What people think of four parts of IT, from bad to good"
      definition={definition}
      height={240}
    />
  );
}
