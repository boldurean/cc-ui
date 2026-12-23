import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

// Each step stands in the middle, so the funnel narrows from both sides.
const steps = [
  { step: 'Opened', tickets: 480 },
  { step: 'Read by a person', tickets: 431 },
  { step: 'Has an owner', tickets: 352 },
  { step: 'Has an answer', tickets: 297 },
  { step: 'Closed', tickets: 264 },
];

const definition = defineChart({
  marks: [
    barX(steps, {
      x1: ({ tickets }) => -tickets / 2,
      x2: ({ tickets }) => tickets / 2,
      y: 'step',
      radius: 4,
    }),
    decorative(
      text(steps, {
        x: () => 0,
        y: 'step',
        text: 'tickets',
        fill: 'var(--color-white)',
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear, axis: false },
    y: { scale: () => scaleBand<string>().padding(0.08) },
  },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'y', label: 'Step' },
      { field: 'tickets', label: 'Tickets' },
    ],
  },
});

export function BarChart10() {
  return (
    <Chart
      ariaLabel="How many tickets reach each step, from opened to closed"
      definition={definition}
      height={240}
    />
  );
}
