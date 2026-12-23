import { barY, colorLegend, colorLegendItems, defineChart, group } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const devices = [
  { site: 'Dublin', state: 'In use', count: 184 },
  { site: 'Dublin', state: 'In stock', count: 42 },
  { site: 'Leeds', state: 'In use', count: 131 },
  { site: 'Leeds', state: 'In stock', count: 58 },
  { site: 'Cork', state: 'In use', count: 76 },
  { site: 'Cork', state: 'In stock', count: 19 },
  { site: 'Bristol', state: 'In use', count: 52 },
  { site: 'Bristol', state: 'In stock', count: 33 },
];

const definition = defineChart({
  marks: [
    barY(devices, {
      x: 'site',
      y: 'count',
      color: 'state',
      layout: group({ padding: 0.12 }),
      maxThickness: 24,
      radius: { end: 4 },
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.35) },
    y: { scale: scaleLinear().domain([0, 200]), grid: true, axis: { ticks: { count: 4 } } },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focus: 'group-x',
  focusRing: false,
  tooltip,
});

export function BarChart3() {
  return (
    <Chart
      ariaLabel="Laptops in use and in stock at each site"
      definition={definition}
      height={260}
    />
  );
}
