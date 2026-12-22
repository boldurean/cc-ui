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

const groups = [
  { name: 'Hardware', color: 'var(--chart-petrol)', label: 'var(--color-white)' },
  { name: 'Accounts', color: 'var(--chart-amber)', label: 'var(--color-black)' },
  { name: 'Network', color: 'var(--chart-sky)', label: 'var(--color-black)' },
];
// The part in front of the slash is the group, so its boxes stay together.
const topics = [
  { path: 'Hardware/Laptop', tickets: 12 },
  { path: 'Hardware/Screen', tickets: 8 },
  { path: 'Hardware/Printer', tickets: 8 },
  { path: 'Accounts/Password', tickets: 11 },
  { path: 'Accounts/Access', tickets: 7 },
  { path: 'Network/Wi-Fi', tickets: 9 },
  { path: 'Network/Line', tickets: 3 },
];
const all = topics.reduce((sum, { tickets }) => sum + tickets, 0);
const groupOf = (path = '') => groups.find(({ name }) => path.startsWith(name));

const definition = defineChart({
  marks: [
    treemap(topics, {
      path: 'path',
      delimiter: '/',
      value: 'tickets',
      color: ({ data }) => groupOf(data?.path)?.name ?? '',
      label: 'name',
      labelFill: ({ data }) => groupOf(data?.path)?.label ?? 'var(--foreground)',
      labelFontSize: 12,
      labelFontWeight: 500,
      inset: 1,
      radius: 4,
      states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: groups.map(({ name }) => name), range: groups.map(({ color }) => color) },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'topic', label: 'Topic', text: ({ datum }) => datum.name },
      { id: 'tickets', label: 'Tickets', text: ({ datum }) => `${datum.value}` },
    ],
  },
});

export function Treemap10() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>{all} open tickets</CardTitle>
        <CardDescription>By topic</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`${all} open tickets by topic, in three groups. Hardware has the most`}
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="flex-wrap gap-x-4 gap-y-1 px-5 pb-3 text-muted-foreground text-sm">
        {groups.map(({ name, color }) => (
          <span className="flex items-center gap-2" key={name}>
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            {name}
          </span>
        ))}
      </CardFooter>
    </Card>
  );
}
