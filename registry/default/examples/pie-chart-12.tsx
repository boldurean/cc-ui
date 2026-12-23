import { defineChart } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const all = 12;
const free = 5;
const rooms = [
  { room: 'Room A', until: 'until 15:00' },
  { room: 'Room D', until: 'until 16:30' },
  { room: 'Room F', until: 'all day' },
];

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        radialArc(
          pie(
            [
              { state: 'Free', count: free },
              { state: 'Taken', count: all - free },
            ],
            { value: 'count' }
          ),
          {
            innerRadius: ({ radius }) => radius * 0.68,
            fill: ({ state }) => (state === 'Free' ? 'var(--chart-teal)' : 'var(--chart-soft)'),
            key: 'state',
            stroke: 'var(--background)',
            strokeWidth: 2,
          }
        ),
      ],
    }),
  ],
  scales: { x: null, y: null },
  margin: 0,
  focus: focusDisabled,
  keyboard: false,
});

export function PieChart12() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Meeting rooms</CardTitle>
        <CardDescription>Dublin, second floor</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-wrap items-center gap-x-5 gap-y-4">
        <div className="relative w-30">
          <Chart
            ariaLabel={`${free} of ${all} rooms are free`}
            definition={definition}
            height={120}
            initialWidth={120}
          />
          <p
            aria-hidden="true"
            className="absolute inset-0 grid place-content-center text-center text-muted-foreground text-xs"
          >
            <span className="font-semibold text-foreground text-lg leading-5">{free}</span>
            of {all} free
          </p>
        </div>
        <div className="min-w-32 flex-1 text-sm">
          <dl className="grid gap-1.5">
            {rooms.map(({ room, until }) => (
              <div className="flex justify-between gap-2" key={room}>
                <dt>{room}</dt>
                <dd className="text-muted-foreground tabular-nums">{until}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-1.5 text-muted-foreground">and {free - rooms.length} more</p>
        </div>
      </CardPanel>
    </Card>
  );
}
