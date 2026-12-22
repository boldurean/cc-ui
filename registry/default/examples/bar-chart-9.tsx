import { barY, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { waterfall } from '@tanstack/charts/transform/waterfall';
import { Chart } from '@/registry/default/ui/charts';

const moves = [
  { step: 'In January', laptops: 320 },
  { step: 'Bought', laptops: 144 },
  { step: 'Repaired', laptops: 38 },
  { step: 'Broken', laptops: -61 },
  { step: 'Sold', laptops: -55 },
];
// Each bar starts where the one before it ends. The first and the last stand on the ground.
const steps = waterfall(moves, { value: 'laptops', total: true }).map((row) =>
  row.kind === 'total'
    ? { ...row, step: 'In December' }
    : { ...row, kind: row.start === 0 ? ('total' as const) : row.kind }
);
const colors = {
  total: 'var(--chart-petrol)',
  increase: 'var(--chart-teal)',
  decrease: 'var(--chart-orange)',
};
const signs = { total: '', increase: '+', decrease: '−' };
const change = ({ delta, kind }: (typeof steps)[number]) => `${signs[kind]}${Math.abs(delta)}`;

const definition = defineChart({
  marks: [
    barY(steps, {
      x: 'step',
      y1: 'start',
      y2: 'end',
      fill: ({ kind }) => colors[kind],
      maxThickness: 40,
      radius: 3,
    }),
    decorative(
      text(steps, {
        x: 'step',
        y: ({ start, end }) => Math.max(start, end),
        text: change,
        dy: -12,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.2) },
    y: { scale: scaleLinear().domain([0, 600]), grid: true, axis: { ticks: { count: 3 } } },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Step' },
      { id: 'change', label: 'Laptops', text: ({ datum }) => change(datum) },
    ],
  },
});

export function BarChart9() {
  return (
    <Chart
      ariaLabel="How the number of laptops changed from January to December"
      definition={definition}
      height={260}
    />
  );
}
