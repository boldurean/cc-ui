import { defineChart, lineY, ruleY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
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

const limit = 27;
const heat = [22.4, 22.6, 22.5, 23.1, 23.8, 24.9, 26.2, 27.4, 28.3, 29.1].map((degrees, step) => ({
  time: 11 * 60 + step * 20,
  degrees,
}));
const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
const since = heat.find(({ degrees }) => degrees > limit)?.time ?? 0;

const definition = defineChart({
  marks: [
    ruleY([limit], { stroke: 'var(--chart-orange)', strokeDasharray: '4 3' }),
    lineY(heat, { x: 'time', y: 'degrees' }),
  ],
  scales: {
    x: { scale: scaleLinear, axis: { ticks: { values: [660, 720, 780, 840], format: clock } } },
    y: {
      scale: scaleLinear().domain([20, 30]),
      grid: true,
      axis: { ticks: { values: [20, 25, 30], format: (degrees) => `${degrees}°` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'time', label: 'Time', text: ({ datum }) => clock(datum.time) },
      { id: 'heat', label: 'Heat', text: ({ datum }) => `${datum.degrees}°` },
    ],
  },
});

export function LineChart8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Server room, Hall 1</CardTitle>
        <CardAction>
          <Badge variant="error">29.1°</Badge>
        </CardAction>
        <CardDescription>
          Over {limit}° since {clock(since)}
        </CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Heat in Hall 1 since 11:00. The limit of 27° was passed at 13:20"
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Open a ticket
        </Button>
      </CardFooter>
    </Card>
  );
}
