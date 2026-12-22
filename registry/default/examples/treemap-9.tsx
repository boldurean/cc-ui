import { defineChart } from '@tanstack/charts';
import { sunburst } from '@tanstack/charts/hierarchy/sunburst';
import { polar } from '@tanstack/charts/polar';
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
  { name: 'Tickets', color: 'var(--chart-petrol)' },
  { name: 'Projects', color: 'var(--chart-teal)' },
  { name: 'Meetings', color: 'var(--chart-amber)' },
];
const hours = [
  { path: 'Tickets/Accounts', hours: 22 },
  { path: 'Tickets/Hardware', hours: 18 },
  { path: 'Tickets/Wi-Fi', hours: 12 },
  { path: 'Projects/New office', hours: 16 },
  { path: 'Projects/Phones', hours: 8 },
  { path: 'Meetings/Team', hours: 9 },
  { path: 'Meetings/Suppliers', hours: 5 },
];

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        sunburst(hours, {
          path: 'path',
          delimiter: '/',
          value: 'hours',
          innerRadius: ({ radius }) => radius * 0.34,
          ringPadding: 2,
          color: ({ branchId }) => branchId?.replace('/', '') ?? '',
          stroke: 'var(--background)',
          strokeWidth: 1.5,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: groups.map(({ name }) => name), range: groups.map(({ color }) => color) },
  guides: false,
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'name', label: 'Work' },
      { id: 'hours', label: 'Time', text: ({ datum }) => `${datum.value} h` },
    ],
  },
});

export function Treemap9() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Where the time goes</CardTitle>
        <CardDescription>Help desk, last week</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-wrap items-center gap-x-4 gap-y-4">
        <Chart
          ariaLabel="Hours of last week in three groups. More than half goes to tickets"
          className="w-44"
          definition={definition}
          height={176}
          initialWidth={176}
        />
        <ul className="grid gap-2 text-sm">
          {groups.map(({ name, color }) => (
            <li className="flex items-center gap-2" key={name}>
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {name}
            </li>
          ))}
        </ul>
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        More than half goes to tickets
      </CardFooter>
    </Card>
  );
}
