import { defineChart } from '@tanstack/charts';
import { treemap } from '@tanstack/charts/hierarchy/treemap';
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

const costs = [
  { path: 'Licenses', euros: 310, state: 'Fixed' },
  { path: 'Cloud', euros: 260, state: 'Fixed' },
  { path: 'Laptops', euros: 240, state: 'Open' },
  { path: 'Lines', euros: 150, state: 'Fixed' },
  { path: 'Servers', euros: 150, state: 'Open' },
  { path: 'Support', euros: 110, state: 'Fixed' },
  { path: 'Training', euros: 60, state: 'Open' },
];

const definition = defineChart({
  marks: [
    treemap(costs, {
      path: 'path',
      delimiter: '/',
      value: 'euros',
      color: ({ data }) => data?.state ?? 'Fixed',
      label: 'name',
      labelFill: ({ data }) =>
        data?.state === 'Open' ? 'var(--color-white)' : 'var(--foreground)',
      labelFontSize: 12,
      labelFontWeight: 500,
      inset: 1,
      radius: 4,
      states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: ['Fixed', 'Open'], range: ['var(--chart-soft)', 'var(--chart-petrol)'] },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'part', label: 'Part', text: ({ datum }) => datum.name },
      { id: 'cost', label: 'Cost', text: ({ datum }) => `€${datum.value},000` },
    ],
  },
});

export function Treemap5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>IT budget 2027</CardTitle>
        <CardDescription>€1.28 million, €450,000 still open</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="The IT budget in seven parts. Three of them are still open"
          definition={definition}
          height={210}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="gap-4 px-5 pb-3 text-muted-foreground text-sm">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="size-2 rounded-full bg-(--chart-petrol)" />
          Still open
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="size-2 rounded-full bg-(--chart-soft)" />
          Fixed
        </span>
      </CardFooter>
    </Card>
  );
}
