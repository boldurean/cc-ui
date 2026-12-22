import { defineChart } from '@tanstack/charts';
import { angleGrid, focusGroupAngle, polar, radialArea, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveLinearClosed } from 'd3-shape';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const topics = ['Price', 'Speed', 'Quality', 'Answers', 'Returns'];
const suppliers = [
  { name: 'Hartmann', color: 'var(--chart-petrol)', scores: [6, 9, 8, 9, 8] },
  { name: 'Northlink', color: 'var(--chart-orange)', scores: [9, 5, 6, 5, 7] },
];
const points = suppliers.flatMap(({ name, color, scores }) =>
  scores.map((score, index) => ({ name, color, score, topic: topics.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.76,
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
          color: 'name',
          curve: curveLinearClosed,
          fillOpacity: 0.12,
          stroke: ({ color }) => color,
          strokeWidth: 2,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    domain: suppliers.map(({ name }) => name),
    range: suppliers.map(({ color }) => color),
  },
  focus: focusGroupAngle,
  tooltip,
});

export function RadarChart7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Two suppliers</CardTitle>
        <CardDescription>From 14 orders this year</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Two suppliers in five topics. Northlink is cheaper, Hartmann is better at the rest"
          definition={definition}
          height={240}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="gap-4 px-5 pb-3 text-muted-foreground text-sm">
        {suppliers.map(({ name, color }) => (
          <span className="flex items-center gap-2" key={name}>
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            {name}
          </span>
        ))}
      </CardFooter>
    </Card>
  );
}
