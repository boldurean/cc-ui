import { defineChart } from '@tanstack/charts';
import { angleGrid, polar, radialArea, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { curveLinearClosed } from 'd3-shape';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const topics = ['Speed', 'Battery', 'Screen', 'Weight', 'Price', 'Repair'];
const scores = {
  'Model A': [8, 6, 9, 5, 4, 7],
  'Model B': [6, 9, 7, 8, 8, 5],
  'Model C': [9, 4, 6, 7, 5, 8],
  'Model D': [5, 7, 8, 4, 9, 6],
  'Model E': [7, 5, 5, 9, 6, 9],
};
const strokes: Record<string, string> = {
  'Model A': 'var(--chart-petrol)',
  'Model B': 'var(--chart-orange)',
  'Model C': 'var(--chart-amber)',
  'Model D': 'var(--chart-teal)',
  'Model E': 'var(--chart-sky)',
};
const strokeOf = ({ model }: { model: string }) => strokes[model] ?? 'var(--chart-gray)';

const radarOf = (count: number) =>
  defineChart({
    marks: [
      polar({
        radiusRatio: 0.78,
        scales: {
          angle: { scale: scalePoint<string>().domain(topics), wrap: true },
          radius: { scale: scaleLinear().domain([0, 10]) },
        },
        guides: [
          radialGrid({
            values: [5, 10],
            shape: 'polygon',
            stroke: 'var(--border)',
            strokeOpacity: 1,
          }),
          angleGrid({ labels: true, stroke: 'var(--border)', strokeOpacity: 1 }),
        ],
        marks: [
          radialArea(
            Object.entries(scores)
              .slice(0, count)
              .flatMap(([model, values]) =>
                values.map((score, index) => ({ model, score, topic: topics.at(index) ?? '' }))
              ),
            {
              angle: 'topic',
              radius: 'score',
              color: 'model',
              curve: curveLinearClosed,
              fillOpacity: 0.12,
              stroke: strokeOf,
              strokeWidth: 2,
            }
          ),
        ],
      }),
    ],
    scales: { x: null, y: null },
    color: { domain: Object.keys(strokes), range: Object.values(strokes) },
    ...still,
  });
const fiveShapes = radarOf(5);
const twoShapes = radarOf(2);

export const FiveShapes = () => (
  <Chart
    ariaLabel="A radar with five shapes"
    className="w-full"
    definition={fiveShapes}
    height={210}
  />
);
export const TwoShapes = () => (
  <Chart
    ariaLabel="A radar with two shapes"
    className="w-full"
    definition={twoShapes}
    height={210}
  />
);
