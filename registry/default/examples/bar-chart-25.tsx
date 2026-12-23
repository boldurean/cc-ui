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

const months = [
  { month: 'Aug', out: 18, back: 11 },
  { month: 'Sep', out: 34, back: 16 },
  { month: 'Oct', out: 22, back: 19 },
  { month: 'Nov', out: 26, back: 24 },
  { month: 'Dec', out: 12, back: 21 },
];
const more = months.reduce((sum, { out, back }) => sum + out - back, 0);
const ways = [
  { way: 'Given out', color: 'var(--chart-petrol)' },
  { way: 'Came back', color: 'var(--chart-teal)' },
];
// The left side counts below zero. People only see the number without the minus.
const given = months.map(({ month, out }) => ({
  month,
  way: 'Given out',
  laptops: out,
  side: -out,
}));
const returned = months.map(({ month, back }) => ({
  month,
  way: 'Came back',
  laptops: back,
  side: back,
}));

const numbersOf = (rows: typeof given, anchor: 'start' | 'end', dx: number) =>
  decorative(
    text(rows, {
      x: 'side',
      y: 'month',
      text: 'laptops',
      anchor,
      dx,
      fontSize: 12,
      fontWeight: 500,
    })
  );

const definition = defineChart({
  marks: [
    barX([...given, ...returned], {
      x: 'side',
      y: 'month',
      color: 'way',
      maxThickness: 20,
      radius: { end: 4 },
    }),
    numbersOf(given, 'end', -6),
    numbersOf(returned, 'start', 6),
  ],
  scales: {
    x: { scale: scaleLinear().domain([-42, 32]), axis: false },
    y: { scale: () => scaleBand<string>().padding(0.3) },
  },
  color: { domain: ways.map(({ way }) => way), range: ways.map(({ color }) => color) },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: ['y', 'group', { channel: 'x', text: ({ datum }) => `${datum.laptops}` }],
  },
});

export function BarChart25() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Laptops out and back</CardTitle>
        <CardDescription>{more} more went out since August</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Laptops given out and laptops that came back, from August to December"
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="gap-4 px-5 pb-3 text-muted-foreground text-sm">
        {ways.map(({ way, color }) => (
          <span className="flex items-center gap-2" key={way}>
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            {way}
          </span>
        ))}
      </CardFooter>
    </Card>
  );
}
