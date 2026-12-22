import { areaY, colorLegend, colorLegendItems, defineChart, stack } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const hours = {
  Hardware: [18, 24, 41, 62, 58, 36, 22, 19, 27, 48, 71, 64],
  Network: [32, 28, 22, 19, 26, 44, 63, 58, 37, 24, 21, 29],
  Accounts: [12, 19, 27, 24, 17, 14, 22, 38, 52, 47, 31, 22],
  Printers: [22, 18, 14, 21, 33, 39, 28, 17, 12, 16, 24, 34],
};
const work = Object.entries(hours).flatMap(([team, values]) =>
  values.map((spent, index) => ({ team, spent, month: new Date(Date.UTC(2026, index)) }))
);

const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' });

const definition = defineChart({
  marks: [
    areaY(work, {
      x: 'month',
      y: 'spent',
      color: 'team',
      layout: stack({ offset: 'wiggle', order: 'inside-out' }),
      fillOpacity: 1,
      stroke: 'var(--background)',
      strokeWidth: 1,
    }),
  ],
  scales: {
    x: { scale: scaleUtc },
    y: { scale: scaleLinear, axis: false },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focus: 'group-x',
  tooltip: {
    use: tooltip,
    items: [{ channel: 'x', text: ({ xValue }) => monthName.format(xValue) }],
  },
});

export function AreaChart4() {
  return (
    <Chart
      ariaLabel="How the hours of each team change over the months"
      definition={definition}
      height={260}
    />
  );
}
