import { defineChart, lineY, rollingWindow } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const counts = [
  14, 22, 19, 31, 26, 9, 7, 18, 27, 24, 33, 21, 8, 11, 25, 29, 36, 28, 32, 12, 9, 30, 34, 41, 38,
  35, 14, 13,
];
const tickets = counts.map((opened, index) => ({
  day: new Date(Date.UTC(2026, 10, 2 + index)),
  opened,
}));

// The mean of seven days evens out the quiet weekends.
const weeks = rollingWindow(tickets, {
  size: 7,
  orderBy: 'day',
  anchor: 'end',
  partial: false,
  outputs: { mean: { value: 'opened', reduce: 'mean' } },
});

const dayName = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

const definition = defineChart({
  marks: [
    lineY(tickets, {
      x: 'day',
      y: 'opened',
      z: () => 'New',
      stroke: 'var(--chart-soft)',
      strokeWidth: 1.5,
    }),
    lineY(weeks, {
      x: 'day',
      y: 'mean',
      z: () => 'Mean of 7 days',
      stroke: 'var(--chart-petrol)',
      strokeWidth: 2.5,
    }),
  ],
  scales: {
    x: { scale: scaleUtc },
    y: { scale: scaleLinear().domain([0, 45]), grid: true, axis: { ticks: { count: 3 } } },
  },
  focus: 'group-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day', text: ({ xValue }) => dayName.format(xValue) },
      { channel: 'y', label: 'Tickets', text: ({ yValue }) => `${Math.round(Number(yValue))}` },
    ],
  },
});

export function LineChart3() {
  return (
    <Chart
      ariaLabel="New tickets by day in November, with the mean of seven days"
      definition={definition}
      height={240}
    />
  );
}
