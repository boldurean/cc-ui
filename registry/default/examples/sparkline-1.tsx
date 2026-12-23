import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';

const values = [38, 42, 40, 47, 45, 52, 49, 58, 55, 63, 61, 68];
const load = values.map((share, week) => ({ week, share }));

// No axes, no grid and no tooltip: a sparkline shows the shape, the text beside it says the number.
const definition = defineChart({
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
  focus: focusDisabled,
  keyboard: false,
});

export function Sparkline1() {
  return (
    <div className="flex items-center gap-4">
      <span className="font-semibold text-2xl tabular-nums">68%</span>
      <Chart
        ariaLabel="Storage in use over 12 weeks, from 38% to 68%"
        className="w-32"
        definition={definition}
        height={36}
      />
    </div>
  );
}
