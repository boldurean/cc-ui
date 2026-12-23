import { defineChart, dot, link, text } from '@tanstack/charts';
import type { ChartCurve } from '@tanstack/charts';
import { treeLayout } from '@tanstack/charts/hierarchy/tree';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const devices = [
  { path: 'Router/Switch 1/SRV-01' },
  { path: 'Router/Switch 1/SRV-02' },
  { path: 'Router/Switch 1/SRV-03' },
  { path: 'Router/Switch 2/SRV-04' },
  { path: 'Router/Switch 2/SRV-05' },
  { path: 'Router/Wi-Fi/Floor 1' },
  { path: 'Router/Wi-Fi/Floor 2' },
  { path: 'Router/Wi-Fi/Floor 3' },
];
const { nodes, links } = treeLayout(devices, { path: 'path', delimiter: '/', orientation: 'left' });
const ends = nodes.filter(({ external }) => external);
const middles = nodes.filter(({ internal }) => internal);

const wave: ChartCurve = {
  line: ([[x1, y1] = [0, 0], [x2, y2] = [0, 0]]) =>
    `M${x1},${y1}C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`,
  area: () => '',
};

const definition = defineChart({
  marks: [
    decorative(
      link(links, {
        x1: 'x1',
        y1: 'y1',
        x2: 'x2',
        y2: 'y2',
        key: 'id',
        curve: wave,
        stroke: 'var(--chart-soft)',
        strokeWidth: 1.5,
      })
    ),
    dot(nodes, {
      x: 'x',
      y: 'y',
      key: 'id',
      r: 4.5,
      color: ({ internal }) => (internal ? 'Network' : 'Devices'),
    }),
    decorative(
      text(ends, { x: 'x', y: 'y', text: 'name', key: 'id', anchor: 'start', dx: 10, fontSize: 12 })
    ),
    decorative(text(middles, { x: 'x', y: 'y', text: 'name', key: 'id', dy: -14, fontSize: 12 })),
  ],
  scales: {
    x: { scale: scaleLinear, axis: false },
    y: { scale: scaleLinear, axis: false },
  },
  color: {
    domain: ['Network', 'Devices'],
    range: ['var(--chart-petrol)', 'var(--chart-teal)'],
  },
  margin: { top: 12, right: 72, bottom: 12, left: 24 },
  tooltip: { use: tooltip, items: [{ field: 'name', label: 'Device' }] },
});

export function Network1() {
  return <Chart ariaLabel="What hangs on the router" definition={definition} height={300} />;
}
