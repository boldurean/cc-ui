import { defineChart, dot, link, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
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

const memories = [
  {
    memory: '8 GB',
    seconds: [
      28, 61, 30, 46, 42, 44, 50, 34, 40, 46, 63, 57, 35, 63, 57, 44, 61, 44, 51, 40, 55, 47,
    ],
  },
  {
    memory: '16 GB',
    seconds: [
      25, 18, 20, 16, 22, 29, 28, 21, 25, 23, 28, 20, 16, 24, 26, 18, 21, 15, 15, 18, 15, 26,
    ],
  },
  {
    memory: '32 GB',
    seconds: [
      27, 16, 17, 17, 24, 19, 21, 21, 21, 23, 18, 16, 19, 24, 18, 26, 18, 16, 26, 22, 17, 20,
    ],
  },
];

const middleOf = (values: number[]) => values.toSorted((a, b) => a - b).at(values.length / 2) ?? 0;
// Dots with the same number would hide each other, so each one moves a little to the side.
const sideOf = (index: number) => (((index * 5) % 11) - 5) * 0.05;

const starts = memories.flatMap(({ memory, seconds }, place) =>
  seconds.map((spent, index) => ({
    id: `${memory} ${index}`,
    memory,
    seconds: spent,
    x: place + sideOf(index),
  }))
);
const middles = memories.map(({ memory, seconds }, place) => ({
  memory,
  place,
  from: place - 0.32,
  to: place + 0.32,
  middle: middleOf(seconds),
  top: Math.max(...seconds),
}));

const definition = defineChart({
  marks: [
    dot(starts, { x: 'x', y: 'seconds', key: 'id', r: 3.5, fill: 'var(--chart-soft)' }),
    decorative(
      link(middles, {
        x1: 'from',
        x2: 'to',
        y1: 'middle',
        y2: 'middle',
        stroke: 'var(--chart-petrol)',
        strokeWidth: 3,
      })
    ),
    decorative(
      text(middles, {
        x: 'place',
        y: 'top',
        text: ({ middle }) => `${middle} s`,
        dy: -12,
        fontSize: 12,
        fontWeight: 600,
      })
    ),
  ],
  margin: { right: 16 },
  scales: {
    x: {
      scale: scaleLinear().domain([-0.5, 2.5]),
      axis: {
        ticks: { values: [0, 1, 2], format: (place) => memories.at(place)?.memory ?? '' },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 74]),
      grid: true,
      axis: { ticks: { values: [0, 30, 60], format: (seconds) => `${seconds} s` } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'memory', label: 'Memory' },
      { id: 'seconds', label: 'Starts in', text: ({ datum }) => `${datum.seconds} s` },
    ],
  },
});

export function ScatterChart13() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Time to start, by memory</CardTitle>
        <CardDescription>One dot is one laptop</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Seconds to start with 8, 16 and 32 GB of memory. More than 16 GB hardly helps"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">16 GB is enough</CardFooter>
    </Card>
  );
}
