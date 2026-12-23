import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const values = [38, 42, 40, 47, 45, 52, 49, 58, 55, 63, 61, 68];
const load = values.map((share, week) => ({ week, share }));

const line = defineChart({
  marks: [
    areaY(load, { x: 'week', y: 'share', fillOpacity: 0.12 }),
    lineY(load, { x: 'week', y: 'share', strokeWidth: 1.5 }),
    dot(load.slice(-1), { x: 'week', y: 'share', r: 2.5 }),
  ],
  scales: {
    x: { scale: scaleLinear, axis: false },
    y: { scale: scaleLinear().domain([20, 72]), axis: false },
  },
  margin: 4,
  ...still,
});
const Line = () => (
  <Chart
    ariaLabel="A line that goes up"
    className="w-32"
    definition={line}
    height={36}
    initialWidth={128}
  />
);

export const LineAlone = () => (
  <div className="flex justify-center py-6">
    <Line />
  </div>
);
export const LineWithNumber = () => (
  <div className="flex items-center justify-center gap-4 py-6">
    <div className="grid">
      <span className="text-muted-foreground text-xs">Storage in use</span>
      <span className="font-semibold text-2xl text-foreground tabular-nums">68%</span>
    </div>
    <Line />
  </div>
);
