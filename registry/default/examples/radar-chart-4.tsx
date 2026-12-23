import { defineChart } from '@tanstack/charts';
import { angleGrid, focusGroupAngle, polar, radialArea, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveLinearClosed } from 'd3-shape';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const topics = ['Updates', 'Backups', 'Disk space', 'Speed', 'Answers'];
const quarters = {
  'Last quarter': [71, 88, 74, 66, 58],
  'This quarter': [94, 97, 52, 81, 86],
};
const points = Object.entries(quarters).flatMap(([quarter, shares]) =>
  shares.map((share, index) => ({ quarter, share, topic: topics.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.66,
      scales: {
        angle: { scale: scalePoint<string>().domain(topics), wrap: true },
        radius: { scale: scaleLinear().domain([0, 100]) },
      },
      guides: [
        radialGrid({
          values: [25, 50, 75, 100],
          shape: 'polygon',
          stroke: 'var(--border)',
          strokeOpacity: 1,
        }),
        angleGrid({ labels: true, stroke: 'var(--border)', strokeOpacity: 1 }),
      ],
      marks: [
        radialArea(points, {
          angle: 'topic',
          radius: 'share',
          color: 'quarter',
          curve: curveLinearClosed,
          fillOpacity: 0.12,
          stroke: ({ quarter }) =>
            quarter === 'Last quarter' ? 'var(--chart-gray)' : 'var(--chart-petrol)',
          strokeWidth: 2,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    domain: Object.keys(quarters),
    range: ['var(--chart-gray)', 'var(--chart-petrol)'],
  },
  focus: focusGroupAngle,
  tooltip,
});

export function RadarChart4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>How Leeds does</CardTitle>
        <CardAction>
          <Badge variant="success">4 of 5 better</Badge>
        </CardAction>
        <CardDescription>This quarter against the last one</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="How Leeds does in five topics. Only disk space is worse than last quarter"
          definition={definition}
          height={260}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Only disk space is worse, 52% is free
      </CardFooter>
    </Card>
  );
}
