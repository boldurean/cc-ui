import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { angleGrid, focusGroupAngle, polar, radialArea, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveLinearClosed } from 'd3-shape';
import { Chart } from '@/registry/default/ui/charts';

const topics = ['Speed', 'Battery', 'Screen', 'Weight', 'Price', 'Repair'];
const scores = {
  'Model A': [8, 6, 9, 5, 4, 7],
  'Model B': [6, 9, 7, 8, 8, 5],
};
const points = Object.entries(scores).flatMap(([model, values]) =>
  values.map((score, index) => ({ model, score, topic: topics.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.8,
      scales: {
        angle: { scale: scalePoint<string>().domain(topics), wrap: true },
        radius: { scale: scaleLinear().domain([0, 10]) },
      },
      guides: [
        radialGrid({
          values: [2.5, 5, 7.5, 10],
          shape: 'polygon',
          stroke: 'var(--border)',
          strokeOpacity: 1,
        }),
        angleGrid({ labels: true, stroke: 'var(--border)', strokeOpacity: 1 }),
      ],
      marks: [
        radialArea(points, {
          angle: 'topic',
          radius: 'score',
          color: 'model',
          curve: curveLinearClosed,
          fillOpacity: 0.12,
          stroke: ({ model }) =>
            model === 'Model A' ? 'var(--chart-petrol)' : 'var(--chart-orange)',
          strokeWidth: 2,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    legend: colorLegend({
      items: colorLegendItems({ justify: 'center', gap: 16 }),
      placement: 'bottom',
    }),
  },
  focus: focusGroupAngle,
  tooltip,
});

export function RadarChart1() {
  return <Chart ariaLabel="Two laptop models in six topics" definition={definition} height={320} />;
}
