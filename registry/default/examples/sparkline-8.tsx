import { defineChart, dot, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const chartOf = (values: number[], color: string) => {
  const points = values.map((value, index) => ({ index, value }));

  return defineChart({
    marks: [
      lineY(points, { x: 'index', y: 'value', stroke: color, strokeWidth: 1.75 }),
      dot(points.slice(-1), { x: 'index', y: 'value', r: 2.5, fill: color }),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: {
        scale: scaleLinear().domain([Math.min(...values), Math.max(...values)]),
        axis: false,
      },
    },
    margin: 4,
    focus: focusDisabled,
    keyboard: false,
  });
};

// Only the news that needs work is orange.
const news = [
  { text: 'Tickets went down to 48', values: [61, 58, 66, 57, 63, 55, 54, 58, 50, 52, 49, 48] },
  { text: 'Answers take 22 minutes', values: [31, 30, 32, 28, 29, 27, 28, 25, 26, 24, 23, 22] },
  {
    text: 'Storage is at 94%',
    values: [71, 73, 72, 76, 78, 79, 83, 84, 87, 90, 91, 94],
    color: 'var(--chart-orange)',
  },
].map(({ text, values, color = 'var(--chart-petrol)' }) => ({
  text,
  before: values.at(0),
  now: values.at(-1),
  definition: chartOf(values, color),
}));

export function Sparkline8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Good morning, Tim</CardTitle>
        <CardDescription>What changed since yesterday</CardDescription>
      </CardHeader>
      <CardPanel>
        <ul className="grid gap-3 text-sm">
          {news.map(({ text, before, now, definition }) => (
            <li className="flex items-center justify-between gap-3" key={text}>
              {text}
              <Chart
                ariaLabel={`from ${before} to ${now}`}
                className="w-20 shrink-0"
                definition={definition}
                height={24}
                initialWidth={80}
              />
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
