import { defineChart, rect, ruleX, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleUtc } from '@tanstack/charts/scales/time';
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

const dayOf = (date: number) => new Date(Date.UTC(2026, 11, date));
const short = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const today = dayOf(22);

const work = [
  { part: 'Cables', from: 7, to: 14, done: 100 },
  { part: 'Desks', from: 14, to: 24, done: 80 },
  { part: 'Phones', from: 18, to: 31, done: 30 },
  { part: 'Printers', from: 28, to: 31, done: 0 },
].map(({ part, from, to, done }) => ({
  part,
  done,
  start: dayOf(from),
  end: dayOf(to),
  // The part of the bar that is filled.
  reached: new Date(dayOf(from).getTime() + ((to - from) * done * 864e5) / 100),
}));

const definition = defineChart({
  marks: [
    rect(work, {
      x1: 'start',
      x2: 'end',
      y: 'part',
      key: 'part',
      inset: 0.5,
      radius: 4,
      fill: 'color-mix(in oklab, var(--chart-petrol) 16%, var(--background))',
    }),
    decorative(
      rect(
        work.filter(({ done }) => done > 0),
        {
          x1: 'start',
          x2: 'reached',
          y: 'part',
          key: 'part',
          inset: 0.5,
          radius: 4,
          fill: 'var(--chart-petrol)',
        }
      )
    ),
    decorative(
      text(work, {
        x: 'end',
        y: 'part',
        text: ({ done }) => `${done}%`,
        anchor: 'start',
        dx: 8,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
    ruleX([today], { stroke: 'var(--foreground)', strokeDasharray: '3 3' }),
  ],
  margin: { right: 42 },
  scales: {
    x: {
      scale: scaleUtc().domain([dayOf(7), dayOf(31)]),
      axis: {
        ticks: {
          values: [dayOf(7), today, dayOf(31)],
          format: (date) => (date.getTime() === today.getTime() ? 'Today' : short.format(date)),
        },
      },
    },
    y: { scale: () => scaleBand<string>().padding(0.45) },
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'part', label: 'Part' },
      { id: 'start', label: 'From', text: ({ datum }) => short.format(datum.start) },
      { id: 'end', label: 'Until', text: ({ datum }) => short.format(datum.end) },
      { id: 'done', label: 'Done', text: ({ datum }) => `${datum.done}%` },
    ],
  },
});

export function GanttChart7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>New office in Cork</CardTitle>
        <CardAction>
          <Badge variant="success">On time</Badge>
        </CardAction>
        <CardDescription>Opens on January 4</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Four parts of the new office. Cables are done, desks are at 80%, printers come last"
          definition={definition}
          height={170}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        The full color is what is done
      </CardFooter>
    </Card>
  );
}
