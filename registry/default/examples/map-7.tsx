import { defineChart, rect, text } from '@tanstack/charts';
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

const states = [
  { state: 'In use', color: 'var(--chart-soft)', ink: 'var(--foreground)' },
  { state: 'Free', color: 'var(--chart-petrol)', ink: 'var(--color-white)' },
  { state: 'Fault', color: 'var(--chart-orange)', ink: 'var(--color-black)' },
];
const freePorts = [6, 11, 12, 20, 23, 24];
const broken = 17;
const stateOf = (port: number) => {
  if (port === broken) return 'Fault';
  return freePorts.includes(port) ? 'Free' : 'In use';
};

// As on the front of the switch: odd ports in the upper row, even ones below.
const ports = Array.from({ length: 24 }, (_, index) => ({
  port: index + 1,
  state: stateOf(index + 1),
  left: Math.floor(index / 2),
  right: Math.floor(index / 2) + 1,
  top: index % 2,
  bottom: (index % 2) + 1,
  x: Math.floor(index / 2) + 0.5,
  y: (index % 2) + 0.5,
}));

const definition = defineChart({
  marks: [
    rect(ports, {
      x1: 'left',
      x2: 'right',
      y1: 'top',
      y2: 'bottom',
      key: 'port',
      inset: 1,
      radius: 3,
      color: 'state',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(ports, {
        x: 'x',
        y: 'y',
        text: ({ port }) => `${port}`,
        key: 'port',
        fill: (port) => states.find(({ state }) => state === port.state)?.ink ?? '',
        fontSize: 11,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 12]), axis: false },
    y: { scale: scaleLinear().domain([2, 0]), axis: false },
  },
  color: { domain: states.map(({ state }) => state), range: states.map(({ color }) => color) },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'port', label: 'Port', text: ({ datum }) => `${datum.port}` },
      { id: 'state', label: 'State', text: ({ datum }) => datum.state },
    ],
  },
});

export function Map7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Switch SW-04</CardTitle>
        <CardDescription>
          Port {broken} has a fault, {freePorts.length} ports are free
        </CardDescription>
      </CardHeader>
      <CardPanel className="grid gap-4">
        <Chart
          ariaLabel={`The 24 ports of SW-04. Port ${broken} has a fault. Free are ${freePorts.join(', ')}`}
          definition={definition}
          height={60}
          initialWidth={286}
        />
        <ul className="flex gap-4 text-muted-foreground text-sm">
          {states.map(({ state, color }) => (
            <li className="flex items-center gap-2" key={state}>
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {state}
            </li>
          ))}
        </ul>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Turn port {broken} off
        </Button>
      </CardFooter>
    </Card>
  );
}
