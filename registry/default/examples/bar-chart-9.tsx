import { barY, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

// Each bar starts where the one before it ends. The first and the last stand on the ground.
const steps = [
  { step: 'In January', from: 0, to: 320, kind: 'total' },
  { step: 'Bought', from: 320, to: 464, kind: 'more' },
  { step: 'Repaired', from: 464, to: 502, kind: 'more' },
  { step: 'Broken', from: 502, to: 441, kind: 'less' },
  { step: 'Sold', from: 441, to: 386, kind: 'less' },
  { step: 'In December', from: 0, to: 386, kind: 'total' },
];
const colors = {
  total: 'var(--chart-petrol)',
  more: 'var(--chart-teal)',
  less: 'var(--chart-orange)',
};
const change = ({ from, to, kind }: (typeof steps)[number]) =>
  kind === 'total' ? `${to}` : `${to > from ? '+' : '−'}${Math.abs(to - from)}`;

const definition = defineChart({
  marks: [
    barY(steps, {
      x: 'step',
      y1: 'from',
      y2: 'to',
      fill: ({ kind }) => colors[kind as keyof typeof colors],
      maxThickness: 40,
      radius: 3,
    }),
    decorative(
      text(steps, {
        x: 'step',
        y: ({ from, to }) => Math.max(from, to),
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
