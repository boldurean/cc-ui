import { colorLegend, colorLegendItems, defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const traffic = [
  { hour: '06:00', site: 'Dublin', load: 12 },
  { hour: '09:00', site: 'Dublin', load: 58 },
  { hour: '12:00', site: 'Dublin', load: 64 },
  { hour: '15:00', site: 'Dublin', load: 71 },
  { hour: '18:00', site: 'Dublin', load: 33 },
  { hour: '21:00', site: 'Dublin', load: 18 },
  { hour: '06:00', site: 'Leeds', load: 22 },
  { hour: '09:00', site: 'Leeds', load: 41 },
  { hour: '12:00', site: 'Leeds', load: 39 },
  { hour: '15:00', site: 'Leeds', load: 47 },
  { hour: '18:00', site: 'Leeds', load: 52 },
  { hour: '21:00', site: 'Leeds', load: 29 },
];

const definition = defineChart({
  marks: [
    crosshair({ x: true, y: false }),
    lineY(traffic, { x: 'hour', y: 'load', color: 'site' }),
  ],
  scales: {
    x: { scale: () => scalePoint<string>() },
    y: {
      scale: scaleLinear().domain([0, 80]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${value}%` } },
    },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focus: 'group-x',
  tooltip: { use: tooltip, items: [{ channel: 'y', text: ({ yValue }) => `${yValue}%` }] },
});

export function LineChart2() {
  return (
    <Chart
      ariaLabel="Load of the internet line by hour in Dublin and Leeds"
      definition={definition}
      height={260}
    />
  );
}
