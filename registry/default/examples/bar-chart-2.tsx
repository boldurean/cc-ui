import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const reasons = [
  { reason: 'Password forgotten', tickets: 148 },
  { reason: 'Laptop is slow', tickets: 96 },
  { reason: 'No Wi-Fi', tickets: 71 },
  { reason: 'Printer is stuck', tickets: 54 },
  { reason: 'Screen stays black', tickets: 22 },
];

const definition = defineChart({
  marks: [
    barX(reasons, { x: 'tickets', y: 'reason', maxThickness: 16, radius: { end: 4 } }),
    decorative(
      text(reasons, {
        x: 'tickets',
        y: 'reason',
        text: 'tickets',
        key: 'reason',
        anchor: 'start',
        dx: 8,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear, axis: false },
    y: { scale: scaleBand },
  },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'y', label: 'Reason' },
      { channel: 'x', label: 'Tickets' },
    ],
  },
});

export function BarChart2() {
  return <Chart ariaLabel="Reasons for tickets this week" definition={definition} height={200} />;
}
