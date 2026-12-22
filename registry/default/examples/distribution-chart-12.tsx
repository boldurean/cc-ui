import { defineChart, dot, rect } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const sites = [
  { site: 'Dublin', low: 620, high: 940, middle: 880 },
  { site: 'Leeds', low: 210, high: 480, middle: 390 },
  { site: 'Cork', low: 180, high: 240, middle: 220 },
  { site: 'Bristol', low: 90, high: 460, middle: 240 },
].map((row) => ({ ...row, state: row.high > row.low * 3 ? 'Changes a lot' : 'Steady' }));

const definition = defineChart({
  marks: [
    rect(sites, {
      x1: 'low',
      x2: 'high',
      y: 'site',
      key: 'site',
      color: 'state',
      inset: 0,
      radius: 5,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      dot(sites, {
        x: 'middle',
        y: 'site',
        r: 5,
        fill: 'var(--chart-petrol)',
        stroke: 'var(--background)',
        strokeWidth: 2,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 1000]),
      grid: true,
      axis: {
        ticks: {
          values: [0, 500, 1000],
          format: (speed) => (speed === 1000 ? '1,000 Mbit/s' : `${speed}`),
        },
      },
    },
    y: { scale: () => scaleBand<string>().padding(0.62) },
  },
  color: {
    domain: ['Steady', 'Changes a lot'],
    range: ['var(--chart-soft)', 'color-mix(in oklab, var(--chart-orange) 40%, var(--background))'],
  },
  margin: { right: 34 },
  focus: 'nearest-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'site', label: 'Site' },
      { field: 'high', label: 'Fastest' },
      { field: 'middle', label: 'Middle' },
      { field: 'low', label: 'Slowest' },
    ],
  },
});

export function DistributionChart12() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Internet speed by site</CardTitle>
        <CardDescription>The dot is the middle of the week</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Slowest and fastest internet at four sites. Dublin is fast, Bristol changes the most"
          definition={definition}
          height={180}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        In Bristol it changes the most
      </CardFooter>
    </Card>
  );
}
