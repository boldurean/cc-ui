import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const sites = [
  { site: 'Dublin', tickets: 96 },
  { site: 'Leeds', tickets: 91 },
  { site: 'Cork', tickets: 84 },
];
const barsFrom = (start: number) =>
  defineChart({
    marks: [
      barY(sites, {
        x: 'site',
        y1: () => start,
        y2: 'tickets',
        maxThickness: 32,
        radius: { end: 4 },
      }),
    ],
    scales: {
      x: { scale: () => scaleBand<string>().padding(0.3) },
      y: { scale: scaleLinear().domain([start, 100]), grid: true, axis: { ticks: { count: 4 } } },
    },
    ...still,
  });
const cutBars = barsFrom(80);
const wholeBars = barsFrom(0);

export const CutBars = () => (
  <Chart ariaLabel="Bars that start at 80" className="w-full" definition={cutBars} height={180} />
);
export const WholeBars = () => (
  <Chart ariaLabel="Bars that start at 0" className="w-full" definition={wholeBars} height={180} />
);
