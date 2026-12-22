import { defineChart } from '@tanstack/charts';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { tooltip } from '@tanstack/charts/tooltip';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const devices = [
  { kind: 'Laptops', count: 214, color: 'var(--chart-petrol)' },
  { kind: 'Screens', count: 188, color: 'var(--chart-orange)' },
  { kind: 'Phones', count: 96, color: 'var(--chart-amber)' },
  { kind: 'Printers', count: 12, color: 'var(--chart-gray)' },
];
const total = devices.reduce((sum, { count }) => sum + count, 0);

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        radialArc(pie(devices, { value: 'count' }), {
          innerRadius: ({ radius }) => radius * 0.68,
          fill: ({ color }) => color,
          key: 'kind',
          // The part gives the tooltip its title and its color.
          z: 'kind',
          stroke: 'var(--background)',
          strokeWidth: 2,
          states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [{ field: 'count', label: 'Devices' }],
  },
});

export function PieChart7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Devices in Dublin</CardTitle>
        <CardDescription>All that are in use today</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-wrap items-center justify-center gap-5">
        <div className="relative w-28 shrink-0">
          <Chart
            ariaLabel={`Devices in Dublin by kind, ${total} in all`}
            definition={definition}
            height={112}
            initialWidth={112}
          />
          <span className="pointer-events-none absolute inset-0 grid place-content-center font-semibold text-xl tabular-nums">
            {total}
          </span>
        </div>
        <ul className="grid min-w-32 flex-1 gap-1.5 text-sm">
          {devices.map(({ kind, count, color }) => (
            <li className="flex items-center gap-2" key={kind}>
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-muted-foreground">{kind}</span>
              <span className="ms-auto font-medium tabular-nums">{count}</span>
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
