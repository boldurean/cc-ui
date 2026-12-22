import { areaY, colorLegend, colorLegendItems, defineChart, stack } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const hours = {
  Hardware: [64, 58, 72, 81, 76, 90],
  Network: [42, 47, 39, 52, 61, 58],
  Accounts: [31, 28, 36, 33, 41, 38],
};
const work = Object.entries(hours).flatMap(([team, values]) =>
  values.map((spent, index) => ({ team, spent, month: months.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    areaY(work, {
      x: 'month',
      y: 'spent',
      color: 'team',
      layout: stack(),
      fillOpacity: 1,
      stroke: 'var(--background)',
      strokeWidth: 1,
    }),
  ],
  scales: {
    x: { scale: () => scalePoint<string>() },
    y: {
      scale: scaleLinear().domain([0, 200]),
      grid: true,
      axis: { ticks: { count: 4 } },
    },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focus: 'group-x',
  tooltip,
});

export function AreaChart2() {
  return (
    <Chart
      ariaLabel="Hours spent on tickets by month and team"
      definition={definition}
      height={260}
    />
  );
}
