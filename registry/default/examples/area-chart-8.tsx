import { areaY, defineChart, ruleY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const received = [120, 180, 260, 410, 520, 480, 610, 570, 430, 300, 210, 140];
const sent = [60, 70, 90, 140, 180, 220, 190, 210, 160, 120, 90, 70];
const traffic = received.map((down, index) => ({
  hour: 7 + index,
  down,
  up: -(sent.at(index) ?? 0),
}));
const clock = (hour: number) => `${hour}:00`;

const definition = defineChart({
  marks: [
    areaY(traffic, { x: 'hour', y: 'down', fill: 'var(--chart-petrol)', fillOpacity: 0.8 }),
    decorative(
      areaY(traffic, { x: 'hour', y: 'up', fill: 'var(--chart-orange)', fillOpacity: 0.8 })
    ),
    ruleY([0], { stroke: 'var(--background)', strokeWidth: 2 }),
  ],
  scales: {
    x: { scale: scaleLinear, axis: { ticks: { values: [8, 12, 16], format: clock } } },
    y: {
      scale: scaleLinear().domain([-300, 700]),
      grid: true,
      axis: { ticks: { values: [-300, 0, 300, 600], format: (speed) => `${Math.abs(speed)}` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'time', label: 'Time', text: ({ datum }) => clock(datum.hour) },
      { id: 'down', label: 'Received', text: ({ datum }) => `${datum.down} Mbit/s` },
      { id: 'up', label: 'Sent', text: ({ datum }) => `${Math.abs(datum.up)} Mbit/s` },
    ],
  },
});

export function AreaChart8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Firewall, today</CardTitle>
        <CardDescription>Mbit/s in both directions</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Data through the firewall by hour, received above and sent below the line"
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-between gap-4 px-5 pb-3 text-sm">
        <span className="flex items-center gap-1.5">
          <ArrowDownIcon aria-hidden="true" className="size-4 text-(--chart-petrol)" />
          Received 1.9 TB
        </span>
        <span className="flex items-center gap-1.5">
          <ArrowUpIcon aria-hidden="true" className="size-4 text-(--chart-orange)" />
          Sent 0.7 TB
        </span>
      </CardFooter>
    </Card>
  );
}
