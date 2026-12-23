import { cell, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { tooltip } from '@tanstack/charts/tooltip';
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

const racks = ['01', '02', '03', '04', '05', '06'];
// The first row is the top of the racks.
const heat = [
  [24, 25, 27, 33, 26, 24],
  [23, 24, 26, 32, 25, 23],
  [22, 23, 25, 29, 24, 22],
  [21, 22, 23, 26, 22, 21],
  [20, 20, 21, 23, 21, 20],
];
const names = new Map([
  [1, 'Top'],
  [3, 'Middle'],
  [5, 'Bottom'],
]);

const steps = [
  { level: 'Cool', below: 23, color: 'color-mix(in oklab, var(--chart-petrol) 10%, transparent)' },
  { level: 'Fine', below: 26, color: 'color-mix(in oklab, var(--chart-petrol) 28%, transparent)' },
  { level: 'Warm', below: 31, color: 'var(--chart-petrol)' },
  { level: 'Too hot', below: 100, color: 'var(--chart-orange)' },
];
const cells = heat.flatMap((row, index) =>
  row.map((degrees, rack) => ({
    degrees,
    rack: racks.at(rack) ?? '',
    row: index + 1,
    level: steps.find(({ below }) => degrees < below)?.level ?? '',
  }))
);
const hottest = Math.max(...heat.flat());

const definition = defineChart({
  marks: [
    cell(cells, {
      x: 'rack',
      y: 'row',
      key: ({ rack, row }) => `${rack} ${row}`,
      color: 'level',
      inset: 1,
      radius: 4,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(cells, {
        x: 'rack',
        y: 'row',
        text: ({ degrees }) => `${degrees}°`,
        fill: ({ level }) =>
          ({ Warm: 'var(--color-white)', 'Too hot': 'var(--color-black)' })[level] ??
          'var(--foreground)',
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleBand<string>().domain(racks) },
    y: {
      scale: scaleBand<number>().domain(heat.map((_, index) => index + 1)),
      axis: { ticks: { values: [...names.keys()], format: (row) => names.get(row) ?? '' } },
    },
  },
  color: { domain: steps.map(({ level }) => level), range: steps.map(({ color }) => color) },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'rack', label: 'Rack' },
      { id: 'heat', label: 'Heat', text: ({ datum }) => `${datum.degrees}°` },
      { field: 'level', label: 'State' },
    ],
  },
});

export function Heatmap6() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Heat in Hall 1</CardTitle>
        <CardAction>
          <Badge variant="error">{hottest}°</Badge>
        </CardAction>
        <CardDescription>Racks 01 to 06, just now</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Heat of six racks at five heights. Rack 04 has ${hottest} degrees at the top`}
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Rack 04 is too hot at the top
      </CardFooter>
    </Card>
  );
}
