import { defineChart } from '@tanstack/charts';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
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

const all = 16;
const done = 12;
const switches = Array.from({ length: all }, (_, index) => ({
  name: `SW-${String(index + 1).padStart(2, '0')}`,
  state: index < done ? 'Done' : 'To go',
  part: 1,
}));

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        // Sixteen parts of the same size, so every switch has a piece of its own.
        radialArc(pie(switches, { value: 'part' }), {
          innerRadius: ({ radius }) => radius * 0.76,
          cornerRadius: 3,
          fill: ({ state }) => (state === 'Done' ? 'var(--chart-teal)' : 'var(--muted)'),
          key: 'name',
          stroke: 'var(--background)',
          strokeWidth: 2,
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'name', label: 'Switch' },
      { field: 'state', label: 'Update' },
    ],
  },
});

export function PieChart15() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Update of the switches</CardTitle>
        <CardDescription>Tonight, 22:00 to 2:00</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-wrap items-center gap-x-5 gap-y-4">
        <div className="relative w-32">
          <Chart
            ariaLabel={`${done} of ${all} switches have the update`}
            definition={definition}
            height={128}
            initialWidth={128}
          />
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-content-center text-center text-muted-foreground text-xs"
          >
            <span className="font-semibold text-foreground text-xl leading-6">{done}</span>
            of {all} done
          </p>
        </div>
        <div className="min-w-32 flex-1 text-muted-foreground text-sm">
          <p className="mb-1 font-medium text-foreground">{all - done} to go</p>
          <p>About 40 minutes. Nothing went wrong.</p>
        </div>
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        The next one is {switches.at(done)?.name}
      </CardFooter>
    </Card>
  );
}
