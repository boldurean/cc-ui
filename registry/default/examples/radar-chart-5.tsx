import { defineChart } from '@tanstack/charts';
import { angleGrid, polar, radialArea, radialGrid } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveCardinalClosed } from 'd3-shape';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const signal = [
  { side: 'N', name: 'North', strength: 44 },
  { side: 'NE', name: 'North east', strength: 21 },
  { side: 'E', name: 'East', strength: 52 },
  { side: 'SE', name: 'South east', strength: 82 },
  { side: 'S', name: 'South', strength: 94 },
  { side: 'SW', name: 'South west', strength: 90 },
  { side: 'W', name: 'West', strength: 84 },
  { side: 'NW', name: 'North west', strength: 70 },
];
const weakest = Math.min(...signal.map(({ strength }) => strength));

const definition = defineChart({
  marks: [
    polar({
      radiusRatio: 0.82,
      scales: {
        angle: {
          scale: scalePoint<string>().domain(signal.map(({ side }) => side)),
          wrap: true,
        },
        radius: { scale: scaleLinear().domain([0, 100]) },
      },
      guides: [
        // Round rings, because the signal really goes around in a circle.
        radialGrid({
          values: [25, 50, 75, 100],
          shape: 'circle',
          stroke: 'var(--border)',
          strokeOpacity: 1,
        }),
        angleGrid({ labels: true, stroke: 'var(--border)', strokeOpacity: 1 }),
      ],
      marks: [
        radialArea(signal, {
          angle: 'side',
          radius: 'strength',
          curve: curveCardinalClosed,
          fill: 'var(--chart-petrol)',
          fillOpacity: 0.14,
          stroke: 'var(--chart-petrol)',
          strokeWidth: 2,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'name', label: 'Side' },
      { id: 'strength', label: 'Signal', text: ({ datum }) => `${datum.strength}%` },
    ],
  },
});

export function RadarChart5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Access point AP-07</CardTitle>
        <CardAction>
          <Badge variant="warning">{weakest}%</Badge>
        </CardAction>
        <CardDescription>Weak to the north east, a lift is there</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Signal of AP-07 to eight sides. Strong to the south, weak to the north east"
          definition={definition}
          height={230}
          initialWidth={286}
        />
      </CardPanel>
    </Card>
  );
}
