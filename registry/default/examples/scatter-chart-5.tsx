import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { hexbin } from '@tanstack/charts/spatial/hexbin';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

// The same cloud of points on every visit, without a list of three hundred numbers.
const points = Array.from({ length: 300 }, (_, index) => {
  const far = Math.sqrt(-2 * Math.log(((index * 0.7549) % 1) * 0.98 + 0.01));
  const turn = ((index * 0.5698) % 1) * Math.PI * 2;
  const second = index % 3 === 0;
  return {
    size: (second ? 66 : 32) + far * Math.cos(turn) * 9,
    seconds: (second ? 34 : 18) + far * Math.sin(turn) * 5,
  };
});

const levels = ['1 or 2', '3 to 5', '6 to 8', '9 or more'];
const shades = [20, 46, 72, 100].map(
  (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
);
const levelOf = (count: number) => levels.at(Math.min(3, Math.floor(count / 3)));

const definition = defineChart({
  marks: [
    hexbin(points, {
      x: 'size',
      y: 'seconds',
      binWidth: 22,
      color: ({ count }) => levelOf(count),
      stroke: 'var(--background)',
      strokeWidth: 1,
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 100]),
      axis: { label: 'Size of the backup', ticks: { count: 5, format: (value) => `${value} GB` } },
    },
    y: {
      scale: scaleLinear().domain([0, 50]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value} s` } },
    },
  },
  color: {
    domain: levels,
    range: shades,
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  tooltip: {
    use: tooltip,
    items: [{ id: 'count', label: 'Backups', text: ({ datum }) => `${datum.count}` }],
  },
});

export function ScatterChart5() {
  return (
    <Chart
      ariaLabel="Size and time of 300 backups. Darker means more of them"
      definition={definition}
      height={300}
    />
  );
}
