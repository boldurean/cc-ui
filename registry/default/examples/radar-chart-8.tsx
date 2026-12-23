import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { angleGrid, polar, radialArea, radialDot, radialGrid } from '@tanstack/charts/polar';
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

const skills = [
  { topic: 'Networks', people: 7 },
  { topic: 'Servers', people: 8 },
  { topic: 'Phones', people: 6 },
  { topic: 'Security', people: 2 },
  { topic: 'Printers', people: 9 },
];
const tooFew = skills.filter(({ people }) => people < 4);

const scales = {
  angle: { scale: scalePoint<string>().domain(skills.map(({ topic }) => topic)), wrap: true },
  radius: { scale: scaleLinear().domain([0, 10]) },
};

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.76,
      scales,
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
        radialArea(skills, {
          angle: 'topic',
          radius: 'people',
          curve: curveLinearClosed,
          fill: 'var(--chart-petrol)',
          fillOpacity: 0.14,
          stroke: 'var(--chart-petrol)',
          strokeWidth: 2,
        }),
      ],
    }),
    decorative(
      polar({
        radiusRatio: 0.76,
        scales,
        marks: [
          radialDot(tooFew, {
            angle: 'topic',
            radius: 'people',
            r: 5,
            fill: 'var(--chart-orange)',
          }),
        ],
      })
    ),
  ],
  scales: { x: null, y: null },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'topic', label: 'Topic' },
      { id: 'people', label: 'Know it', text: ({ datum }) => `${datum.people} of 10` },
    ],
  },
});

export function RadarChart8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>What the team can do</CardTitle>
        <CardDescription>How many of ten people know each topic</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="How many of ten people know five topics. Only two know security"
          definition={definition}
          height={240}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Only 2 people know security
      </CardFooter>
    </Card>
  );
}
