import { defineChart } from '@tanstack/charts';
import { angleGrid, polar, radialBarRadius, radialGrid } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const counts = [4, 3, 2, 5, 18, 42, 57, 44, 51, 48, 26, 9];
const calls = counts.map((count, index) => ({
  hour: `${String(index * 2).padStart(2, '0')}:00`,
  calls: count,
}));

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.84,
      scales: {
        angle: { scale: () => scaleBand<string>().padding(0.08) },
        radius: { scale: scaleLinear().domain([0, 60]) },
      },
      guides: [
        radialGrid({ values: [20, 40, 60], stroke: 'var(--border)', strokeOpacity: 1 }),
        angleGrid({ labels: true, stroke: 'transparent' }),
      ],
      marks: [
        radialBarRadius(calls, {
          angle: 'hour',
          radius: 'calls',
          fill: 'var(--chart-petrol)',
          cornerRadius: 2,
          states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'hour', label: 'From' },
      { field: 'calls', label: 'Calls' },
    ],
  },
});

export function PieChart5() {
  return <Chart ariaLabel="Calls to the help desk by hour" definition={definition} height={300} />;
}
