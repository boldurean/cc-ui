import { defineChart, dot, rect, ruleX, ruleY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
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

const quick = 5;
const useful = 40;
const ideas = [
  { idea: 'Password page', days: 2.1, hours: 64 },
  { idea: 'Spare laptops', days: 2.6, hours: 48 },
  { idea: 'New stickers', days: 1, hours: 18 },
  { idea: 'New ticket tool', days: 9, hours: 70 },
  { idea: 'Clean the stock', days: 8, hours: 12 },
  { idea: 'Label the cables', days: 6, hours: 22 },
  { idea: 'One printer queue', days: 7, hours: 45 },
];
const doFirst = ideas.filter(({ days, hours }) => days < quick && hours > useful);
const others = ideas.filter((idea) => !doFirst.includes(idea));

const definition = defineChart({
  marks: [
    // The corner with little work and much gain.
    decorative(
      rect([{ x1: 0, x2: quick, y1: useful, y2: 80 }], {
        x1: 'x1',
        x2: 'x2',
        y1: 'y1',
        y2: 'y2',
        inset: 0,
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.07,
      })
    ),
    ruleX([quick], { stroke: 'var(--chart-gray)', strokeDasharray: '3 3' }),
    ruleY([useful], { stroke: 'var(--chart-gray)', strokeDasharray: '3 3' }),
    dot(others, { x: 'days', y: 'hours', key: 'idea', r: 5, fill: 'var(--chart-soft)' }),
    dot(doFirst, { x: 'days', y: 'hours', key: 'idea', r: 6, fill: 'var(--chart-petrol)' }),
    decorative(
      text(doFirst, { x: 'days', y: 'hours', text: 'idea', dy: -14, fontSize: 12, fontWeight: 500 })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 10]),
      axis: {
        ticks: { values: [0, 5, 10], format: (days) => (days === 10 ? '10 days' : `${days}`) },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 80]),
      axis: { ticks: { values: [0, 40, 80], format: (hours) => `${hours} h` } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'idea', label: 'Idea' },
      { id: 'days', label: 'Work', text: ({ datum }) => `${datum.days} days` },
      { id: 'hours', label: 'Saves', text: ({ datum }) => `${datum.hours} h a month` },
    ],
  },
});

export function ScatterChart10() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>What to do first</CardTitle>
        <CardDescription>Days of work, and hours saved a month</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Seven ideas by work and gain. The password page and spare laptops are quick and help a lot"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        Two ideas are quick and help a lot
      </CardFooter>
    </Card>
  );
}
