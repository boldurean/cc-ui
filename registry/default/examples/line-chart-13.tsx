import { d3Curve, defineChart, lineY, ruleY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveStepAfter } from 'd3-shape';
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

const goal = 10;
// Working days only, from Monday, December 7.
const dateOf = (index: number) => `Dec ${7 + index + Math.floor(index / 5) * 2}`;
const answers = [18, 16, 17, 14, 15, 9, 8, 9, 7, 8, 7, 7].map((minutes, index) => ({
  index,
  minutes,
}));
const last = answers.length - 1;

const definition = defineChart({
  marks: [
    ruleY([goal], { stroke: 'var(--chart-orange)', strokeDasharray: '4 3' }),
    lineY(answers, {
      x: 'index',
      y: 'minutes',
      curve: d3Curve(curveStepAfter),
      stroke: 'var(--chart-petrol)',
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, last]),
      axis: {
        ticks: {
          values: [0, 5, last],
          format: (index) => (index === last ? 'Today' : dateOf(index)),
        },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 20]),
      grid: true,
      axis: { ticks: { values: [0, 10, 20], format: (minutes) => `${minutes} min` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'day', label: 'Day', text: ({ datum }) => dateOf(datum.index) },
      { id: 'answer', label: 'First answer', text: ({ datum }) => `${datum.minutes} min` },
    ],
  },
});

export function LineChart13() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>First answer</CardTitle>
        <CardAction>
          <Badge variant="success">In time</Badge>
        </CardAction>
        <CardDescription>The dashed line is our goal, {goal} min</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Minutes until the first answer in December. It is below the goal since December 14"
          definition={definition}
          height={150}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        In time since December 14
      </CardFooter>
    </Card>
  );
}
