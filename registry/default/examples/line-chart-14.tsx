import { defineChart, dot, lineY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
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

const all = 240;
const days = 16;
// Working days only, from Monday, December 7.
const dateOf = (index: number) => `Dec ${7 + index + Math.floor(index / 5) * 2}`;
const planned = (index: number) => Math.round(all - (all * index) / days);

const plan = Array.from({ length: days + 1 }, (_, index) => ({
  index,
  left: planned(index),
  row: 'Plan',
}));
const real = [240, 231, 220, 202, 186, 170, 151, 126, 98, 71, 52, 38].map((left, index) => ({
  index,
  left,
  row: 'Left',
}));
const today = real.length - 1;
const left = real.at(-1)?.left ?? 0;

const definition = defineChart({
  marks: [
    lineY(plan, {
      x: 'index',
      y: 'left',
      z: 'row',
      stroke: 'var(--chart-gray)',
      strokeDasharray: '4 4',
      strokeWidth: 1.5,
      lineCap: 'butt',
    }),
    lineY(real, { x: 'index', y: 'left', z: 'row', stroke: 'var(--chart-petrol)' }),
    decorative(dot(real.slice(-1), { x: 'index', y: 'left', r: 4.5, fill: 'var(--chart-petrol)' })),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, days]),
      axis: {
        ticks: {
          values: [0, today, days],
          format: (index) => (index === today ? 'Today' : dateOf(index)),
        },
      },
    },
    y: {
      scale: scaleLinear().domain([0, all]),
      grid: true,
      axis: { ticks: { values: [0, 80, 160, 240] } },
    },
  },
  focus: 'group-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day', text: ({ datum }) => dateOf(datum.index) },
      { channel: 'group', label: 'Line' },
      { channel: 'y', label: 'Laptops' },
    ],
  },
});

export function LineChart14() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Laptops still to move</CardTitle>
        <CardAction>
          <Badge variant="success">On time</Badge>
        </CardAction>
        <CardDescription>
          {left} of {all} are left
        </CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Laptops that still have to move. ${left} are left today, the plan was ${planned(today)}`}
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        <span
          aria-hidden="true"
          className="w-3.5 border-(--chart-gray) border-t-[1.5px] border-dashed"
        />
        The plan, done on {dateOf(days)}
      </CardFooter>
    </Card>
  );
}
