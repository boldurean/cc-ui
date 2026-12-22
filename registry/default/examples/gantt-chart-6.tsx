import { defineChart, rect, ruleX } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleUtc } from '@tanstack/charts/scales/time';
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

const day = (date: string) => new Date(`${date}T00:00:00Z`);
const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const today = day('2026-12-22');
const soon = day('2027-03-22');

const servers = [
  { server: 'SRV-01', start: '2024-03-12', end: '2029-03-12' },
  { server: 'SRV-03', start: '2023-07-03', end: '2028-07-03' },
  { server: 'SRV-05', start: '2025-08-11', end: '2030-08-11' },
  { server: 'SRV-02', start: '2022-01-14', end: '2027-01-14' },
].map(({ server, start, end }) => ({
  server,
  start: day(start),
  end: day(end),
  state: day(end) < soon ? 'Ends soon' : 'Fine',
}));

const definition = defineChart({
  marks: [
    rect(servers, {
      x1: 'start',
      x2: 'end',
      y: 'server',
      key: 'server',
      color: 'state',
      inset: 0.5,
      radius: 4,
    }),
    ruleX([today], { stroke: 'var(--foreground)', strokeDasharray: '3 3' }),
  ],
  scales: {
    x: {
      scale: scaleUtc().domain([day('2022-01-01'), day('2031-01-01')]),
      axis: {
        ticks: {
          values: [day('2022-01-01'), day('2024-01-01'), today, day('2030-01-01')],
          format: (date) =>
            date.getTime() === today.getTime() ? 'Now' : `${date.getUTCFullYear()}`,
        },
      },
    },
    y: { scale: () => scaleBand<string>().padding(0.5) },
  },
  color: {
    domain: ['Fine', 'Ends soon'],
    range: ['var(--chart-petrol)', 'var(--chart-orange)'],
  },
  margin: { left: 60 },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'server', label: 'Server' },
      { id: 'start', label: 'From', text: ({ datum }) => month.format(datum.start) },
      { id: 'end', label: 'Until', text: ({ datum }) => month.format(datum.end) },
    ],
  },
});

export function GanttChart6() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Warranty of the servers</CardTitle>
        <CardAction>
          <Badge variant="warning">1 ends soon</Badge>
        </CardAction>
        <CardDescription>SRV-02 ends on January 14</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Warranty of four servers. The one of SRV-02 ends on January 14, 2027"
          definition={definition}
          height={170}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Make it longer
        </Button>
      </CardFooter>
    </Card>
  );
}
