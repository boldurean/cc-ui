import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { polar, radialBarAngle } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const parts = [
  { part: 'Data', used: 78 },
  { part: 'Calls', used: 41 },
  { part: 'Abroad', used: 96 },
].map((row) => ({
  ...row,
  color: row.used > 90 ? 'var(--chart-orange)' : 'var(--chart-petrol)',
}));

// The first ring is the outer one, so the rings and the list have the same order.
const scales = {
  angle: { scale: scaleLinear().domain([0, 100]) },
  radius: {
    scale: () => scaleBand<string>().padding(0.26),
    range: [
      ({ radius }: { radius: number }) => radius,
      ({ radius }: { radius: number }) => radius * 0.34,
    ] as const,
  },
};

const definition = defineChart({
  marks: [
    decorative(
      polar({
        scales,
        marks: [
          radialBarAngle(parts, {
            angle: () => 100,
            radius: 'part',
            fill: 'var(--chart-petrol)',
            fillOpacity: 0.1,
          }),
        ],
      })
    ),
    polar({
      scales,
      marks: [radialBarAngle(parts, { angle: 'used', radius: 'part', fill: ({ color }) => color })],
    }),
  ],
  scales: { x: null, y: null },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'part', label: 'Part' },
      { id: 'used', label: 'Used', text: ({ datum }) => `${datum.used}%` },
    ],
  },
});

export function PieChart21() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Your phone plan</CardTitle>
        <CardDescription>9 days left in this month</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-wrap items-center gap-x-5 gap-y-4">
        <Chart
          ariaLabel="How much of the plan is used. Days abroad are almost gone"
          className="w-37"
          definition={definition}
          height={148}
          initialWidth={148}
        />
        <ul className="grid min-w-26 flex-1 gap-2 text-sm">
          {parts.map(({ part, used, color }) => (
            <li className="flex items-center gap-2" key={part}>
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {part}
              <span className="ms-auto text-muted-foreground tabular-nums">{used}%</span>
            </li>
          ))}
        </ul>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Add days abroad
        </Button>
      </CardFooter>
    </Card>
  );
}
