import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

// The last twelve working days.
const days = [
  { day: 'Mon, Dec 7', tickets: 61 },
  { day: 'Tue, Dec 8', tickets: 58 },
  { day: 'Wed, Dec 9', tickets: 66 },
  { day: 'Thu, Dec 10', tickets: 57 },
  { day: 'Fri, Dec 11', tickets: 63 },
  { day: 'Mon, Dec 14', tickets: 55 },
  { day: 'Tue, Dec 15', tickets: 54 },
  { day: 'Wed, Dec 16', tickets: 58 },
  { day: 'Thu, Dec 17', tickets: 50 },
  { day: 'Fri, Dec 18', tickets: 52 },
  { day: 'Mon, Dec 21', tickets: 49 },
  { day: 'Tue, Dec 22', tickets: 48 },
].map((row, index) => ({ ...row, index }));
const now = days.at(-1)?.tickets ?? 0;
const weekAgo = days.at(-6)?.tickets ?? 0;
const change = Math.round((now / weekAgo - 1) * 100);

const definition = defineChart({
  marks: [
    crosshair({ x: true, y: false }),
    decorative(
      areaY(days, {
        x: 'index',
        y: 'tickets',
        y1: () => 40,
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.12,
      })
    ),
    lineY(days, { x: 'index', y: 'tickets', stroke: 'var(--chart-petrol)' }),
    decorative(
      dot(days.slice(-1), { x: 'index', y: 'tickets', r: 4, fill: 'var(--chart-petrol)' })
    ),
  ],
  scales: {
    x: { scale: scaleLinear, axis: false },
    y: { scale: scaleLinear().domain([40, 68]), axis: false },
  },
  margin: { top: 4, right: 5, bottom: 0, left: 0 },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'day', label: 'Day', text: ({ datum }) => datum.day },
      { id: 'tickets', label: 'Tickets', text: ({ datum }) => `${datum.tickets}` },
    ],
  },
});

export function Sparkline5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Tickets today</CardTitle>
        <CardAction>
          <Badge variant="success">−{Math.abs(change)}%</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="grid gap-3">
        <p className="font-bold text-3xl tabular-nums">{now}</p>
        <Chart
          ariaLabel={`Tickets of the last ${days.length} working days, down to ${now} today`}
          definition={definition}
          height={72}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        {weekAgo} on Tuesday last week
      </CardFooter>
    </Card>
  );
}
