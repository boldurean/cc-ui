import { defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const tickets = [
  { month: 'Jul', closed: 212 },
  { month: 'Aug', closed: 188 },
  { month: 'Sep', closed: 246 },
  { month: 'Oct', closed: 291 },
  { month: 'Nov', closed: 274 },
  { month: 'Dec', closed: 318 },
];

const definition = defineChart({
  marks: [crosshair({ x: true, y: false }), lineY(tickets, { x: 'month', y: 'closed' })],
  scales: {
    x: { scale: () => scalePoint<string>() },
    y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 4 } } },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Month' },
      { channel: 'y', label: 'Closed' },
    ],
  },
});

export function LineChart1() {
  return <Chart ariaLabel="Closed tickets by month" definition={definition} height={240} />;
}
