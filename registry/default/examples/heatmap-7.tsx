import { cell, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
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

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const week = {
  'Desk 1': ['Taken', 'Taken', 'Taken', 'Taken', 'Free'],
  'Desk 2': ['Taken', 'Taken', 'Taken', 'You', 'Taken'],
  'Desk 3': ['Taken', 'Free', 'Taken', 'Taken', 'Free'],
  'Desk 4': ['Free', 'Taken', 'Taken', 'Taken', 'Free'],
};
const desks = Object.entries(week).flatMap(([desk, states]) =>
  states.map((state, index) => ({ desk, state, day: days.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    cell(desks, {
      x: 'day',
      y: 'desk',
      key: ({ day, desk }) => `${day} ${desk}`,
      color: 'state',
      inset: 2,
      radius: 5,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(
        desks.filter(({ state }) => state !== 'Taken'),
        {
          x: 'day',
          y: 'desk',
          text: 'state',
          fill: ({ state }) => (state === 'You' ? 'var(--color-white)' : 'var(--foreground)'),
          fontSize: 12,
          fontWeight: 500,
        }
      )
    ),
  ],
  scales: {
    x: { scale: scaleBand<string>().domain(days) },
    y: { scale: scaleBand<string>().domain(Object.keys(week)) },
  },
  color: {
    domain: ['Free', 'Taken', 'You'],
    range: [
      'color-mix(in oklab, var(--chart-petrol) 10%, transparent)',
      'var(--chart-soft)',
      'var(--chart-petrol)',
    ],
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'desk', label: 'Desk' },
      { field: 'day', label: 'Day' },
      { field: 'state', label: 'State' },
    ],
  },
});

export function Heatmap7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Desks this week</CardTitle>
        <CardDescription>You sit at desk 2 on Thursday</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Four desks on five days. Three of them are free on Friday"
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Book a desk
        </Button>
      </CardFooter>
    </Card>
  );
}
