import { defineChart, rect, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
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

// Minutes since 9:00.
const breaks = [
  { service: 'Phones', from: 10, to: 25 },
  { service: 'Mail', from: 10, to: 45 },
  { service: 'Files', from: 12, to: 84 },
];
const fine = [{ service: 'Website', from: 0 }];
const clock = (minutes: number) =>
  `${9 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

const definition = defineChart({
  marks: [
    rect(breaks, {
      x1: 'from',
      x2: 'to',
      y: 'service',
      key: 'service',
      inset: 0.5,
      radius: 4,
      fill: 'var(--chart-orange)',
    }),
    decorative(
      text(breaks, {
        x: 'to',
        y: 'service',
        text: ({ from, to }) => `${to - from} min`,
        anchor: 'start',
        dx: 8,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
    // An empty row would look like a mistake, so it says that all was well.
    decorative(
      text(fine, {
        x: 'from',
        y: 'service',
        text: () => 'No break',
        anchor: 'start',
        dx: 4,
        fontSize: 12,
        fill: 'var(--muted-foreground)',
      })
    ),
  ],
  margin: { right: 18 },
  scales: {
    x: {
      scale: scaleLinear().domain([0, 120]),
      grid: true,
      axis: { ticks: { values: [0, 60, 120], format: clock } },
    },
    y: {
      scale: scaleBand<string>()
        .domain([...breaks, ...fine].map(({ service }) => service))
        .padding(0.45),
    },
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'service', label: 'Service' },
      { id: 'from', label: 'From', text: ({ datum }) => clock(datum.from) },
      { id: 'to', label: 'Until', text: ({ datum }) => clock(datum.to) },
    ],
  },
});

export function GanttChart8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>What was down on Monday</CardTitle>
        <CardDescription>A switch broke at 9:10</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Breaks of four services on Monday. Files took the longest, with 72 minutes"
          definition={definition}
          height={170}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>Files took the longest</CardDescription>
        <Button size="sm" variant="outline">
          Read more
        </Button>
      </CardFooter>
    </Card>
  );
}
