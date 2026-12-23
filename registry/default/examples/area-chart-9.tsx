import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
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

const refill = 3;
// Working days only, from Wednesday, December 9. On the day of the refill there are two numbers.
const sheets = [
  { day: 0, left: 340 },
  { day: 1, left: 250 },
  { day: 2, left: 170 },
  { day: refill, left: 80 },
  { day: refill + 0.02, left: 500 },
  { day: 4, left: 410 },
  { day: 5, left: 370 },
  { day: 6, left: 330 },
  { day: 7, left: 280 },
  { day: 8, left: 230 },
  { day: 9, left: 180 },
];
const today = sheets.slice(-1);
const left = today.at(0)?.left ?? 0;
const expected = [...today, { day: 10, left: 120 }, { day: 11, left: 60 }, { day: 12, left: 0 }];
const names: Record<number, string> = { 0: 'Dec 9', [refill]: 'Refill', 9: 'Today', 12: 'Dec 25' };
const dateOf = (day: number) =>
  `Dec ${9 + Math.floor(day) + Math.floor((Math.floor(day) + 2) / 5) * 2}`;

const definition = defineChart({
  marks: [
    decorative(
      areaY(sheets, { x: 'day', y: 'left', fill: 'var(--chart-petrol)', fillOpacity: 0.14 })
    ),
    lineY(sheets, { x: 'day', y: 'left', stroke: 'var(--chart-petrol)' }),
    lineY(expected, {
      x: 'day',
      y: 'left',
      stroke: 'var(--chart-orange)',
      strokeDasharray: '4 4',
      lineCap: 'butt',
    }),
    decorative(dot(today, { x: 'day', y: 'left', r: 4.5, fill: 'var(--chart-petrol)' })),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 12]),
      axis: {
        ticks: { values: Object.keys(names).map(Number), format: (day) => names[day] ?? '' },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 500]),
      grid: true,
      axis: { ticks: { values: [0, 250, 500] } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'day', label: 'Day', text: ({ datum }) => dateOf(datum.day) },
      { id: 'left', label: 'Sheets', text: ({ datum }) => `${datum.left}` },
    ],
  },
});

export function AreaChart9() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Paper in PRN-06</CardTitle>
        <CardDescription>{left} sheets, empty on Friday</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Sheets in the printer. It was filled on December 14, has ${left} today and is empty on Friday`}
          definition={definition}
          height={150}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Remind me
        </Button>
      </CardFooter>
    </Card>
  );
}
