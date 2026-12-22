import { barX, defineChart, text } from '@tanstack/charts';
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

const waits = [
  { priority: 'Urgent', minutes: 12, tickets: 14 },
  { priority: 'High', minutes: 48, tickets: 61 },
  { priority: 'Normal', minutes: 180, tickets: 204 },
  { priority: 'Low', minutes: 540, tickets: 39 },
];
const say = (minutes: number) => (minutes < 60 ? `${minutes} min` : `${minutes / 60} h`);

const definition = defineChart({
  marks: [
    barX(waits, {
      x: 'minutes',
      y: 'priority',
      fill: ({ priority }) =>
        priority === 'Urgent' ? 'var(--chart-orange)' : 'var(--chart-petrol)',
      maxThickness: 14,
      radius: 3,
    }),
    decorative(
      text(waits, {
        x: 'minutes',
        y: 'priority',
        text: ({ minutes }) => say(minutes),
        anchor: 'start',
        dx: 8,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 540]), axis: false },
    y: { scale: () => scaleBand<string>().padding(0.3) },
  },
  margin: { top: 0, right: 40, bottom: 0 },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'priority', label: 'Priority' },
      { id: 'answer', label: 'First answer', text: ({ datum }) => say(datum.minutes) },
      { field: 'tickets', label: 'Tickets' },
    ],
  },
});

export function BarChart17() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Time to a first answer</CardTitle>
        <CardDescription>December, by priority</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Time to a first answer, from 12 minutes for urgent tickets to 9 hours for low ones"
          definition={definition}
          height={128}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Urgent ones go first
      </CardFooter>
    </Card>
  );
}
