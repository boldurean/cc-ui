import { colorLegend, colorLegendItems, d3Curve, defineChart, lineY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveStepAfter } from 'd3-shape';
import { Chart } from '@/registry/default/ui/charts';

const minutes = {
  Phone: [1, 2, 2, 3, 4, 5, 6, 8, 11, 14, 18, 26],
  Mail: [6, 11, 16, 19, 24, 28, 33, 37, 41, 46, 52, 58],
};
// The line runs flat until the next ticket, then goes up.
const steps = Object.entries(minutes).flatMap(([way, values]) =>
  [0, ...new Set(values)].map((wait) => ({
    id: `${way} ${wait}`,
    way,
    wait,
    share: values.filter((value) => value <= wait).length / values.length,
  }))
);

const definition = defineChart({
  marks: [
    lineY(steps, {
      x: 'wait',
      y: 'share',
      color: 'way',
      key: 'id',
      curve: d3Curve(curveStepAfter),
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 60]),
      axis: { ticks: { count: 6, format: (value) => `${value} min` } },
    },
    y: {
      scale: scaleLinear().domain([0, 1]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${Math.round(value * 100)}%` } },
    },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'After', text: ({ xValue }) => `${xValue} min` },
      {
        channel: 'y',
        label: 'Answered',
        text: ({ yValue }) => `${Math.round(Number(yValue) * 100)}%`,
      },
    ],
  },
});

export function DistributionChart4() {
  return (
    <Chart
      ariaLabel="Share of tickets with an answer after so many minutes, by phone and by mail"
      definition={definition}
      height={260}
    />
  );
}
