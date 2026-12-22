import { defineChart, dot, link } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const racks = [
  { rack: 'RK-01', servers: 38 },
  { rack: 'RK-02', servers: 34 },
  { rack: 'RK-03', servers: 31 },
  { rack: 'RK-04', servers: 27 },
  { rack: 'RK-05', servers: 22 },
  { rack: 'RK-06', servers: 16 },
  { rack: 'RK-07', servers: 12 },
  { rack: 'RK-08', servers: 7 },
];

const definition = defineChart({
  marks: [
    decorative(
      link(racks, {
        x1: 'rack',
        x2: 'rack',
        y1: () => 0,
        y2: 'servers',
        key: 'rack',
        stroke: 'var(--chart-soft)',
        strokeWidth: 2,
      })
    ),
    dot(racks, { x: 'rack', y: 'servers', r: 5 }),
  ],
  scales: {
    x: { scale: scaleBand },
    y: { scale: scaleLinear().domain([0, 42]), grid: true, axis: { ticks: { count: 4 } } },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Rack' },
      { channel: 'y', label: 'Servers' },
    ],
  },
});

export function BarChart7() {
  return <Chart ariaLabel="Servers in each rack" definition={definition} height={240} />;
}
