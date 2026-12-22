import { defineChart, dot, lineY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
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

const weeks = ['Nov 24', 'Dec 1', 'Dec 8', 'Dec 15', 'Today'];
const ranks = {
  Laptop: [1, 1, 1, 2, 2],
  'Wi-Fi': [2, 2, 3, 3, 4],
  Printer: [4, 4, 4, 4, 3],
  Password: [3, 3, 2, 1, 1],
};
const places = Object.entries(ranks).flatMap(([topic, list]) =>
  list.map((place, index) => ({ topic, place, week: weeks.at(index) ?? '' }))
);

const lineOf = (points: typeof places, color: string) => [
  lineY(points, { x: 'week', y: 'place', z: 'topic', stroke: color, strokeWidth: 2 }),
  decorative(dot(points, { x: 'week', y: 'place', r: 4.5, fill: color })),
];

const definition = defineChart({
  marks: [
    ...lineOf(
      places.filter(({ topic }) => topic !== 'Password'),
      'var(--chart-gray)'
    ),
    ...lineOf(
      places.filter(({ topic }) => topic === 'Password'),
      'var(--chart-petrol)'
    ),
    decorative(
      text(
        places.filter(({ week }) => week === 'Today'),
        {
          x: 'week',
          y: 'place',
          text: 'topic',
          anchor: 'start',
          dx: 10,
          fontSize: 12,
          fontWeight: 500,
        }
      )
    ),
  ],
  scales: {
    x: {
      scale: () => scalePoint<string>().domain(weeks),
      axis: { ticks: { values: ['Nov 24', 'Dec 8', 'Today'] } },
    },
    y: { scale: scaleLinear().domain([4.3, 1]), axis: { ticks: { values: [1, 2, 3, 4] } } },
  },
  margin: { top: 10, right: 66 },
  focus: 'group-x',
  tooltip,
});

export function LineChart21() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Passwords lead now</CardTitle>
        <CardDescription>Topics of tickets, by place</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Place of four topics over five weeks. Password went from third to first"
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>Third a month ago</CardDescription>
        <Button size="sm" variant="outline">
          Open tickets
        </Button>
      </CardFooter>
    </Card>
  );
}
