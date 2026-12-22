import { defineChart } from '@tanstack/charts';
import { differenceY } from '@tanstack/charts/difference';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const stock = [
  { month: '2026-01-01', plan: 120, real: 132 },
  { month: '2026-02-01', plan: 124, real: 141 },
  { month: '2026-03-01', plan: 128, real: 135 },
  { month: '2026-04-01', plan: 132, real: 118 },
  { month: '2026-05-01', plan: 136, real: 109 },
  { month: '2026-06-01', plan: 140, real: 121 },
  { month: '2026-07-01', plan: 144, real: 150 },
  { month: '2026-08-01', plan: 148, real: 171 },
  { month: '2026-09-01', plan: 152, real: 166 },
].map((row) => ({ ...row, month: new Date(row.month) }));

const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' });

const definition = defineChart({
  marks: [
    differenceY(stock, {
      x: 'month',
      y1: 'plan',
      y2: 'real',
      positiveFill: 'var(--chart-teal)',
      negativeFill: 'var(--chart-orange)',
      fillOpacity: 0.24,
      stroke: 'var(--chart-petrol)',
      comparisonStroke: 'var(--chart-gray)',
      comparisonStrokeDasharray: '4 3',
    }),
  ],
  scales: {
    x: { scale: scaleUtc },
    y: { scale: scaleLinear().domain([80, 180]), grid: true, axis: { ticks: { count: 4 } } },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Month', text: ({ xValue }) => monthName.format(xValue) },
      {
        id: 'real',
        label: 'In stock',
        text: ({ datum }) => ('real' in datum ? `${datum.real}` : null),
      },
      {
        id: 'plan',
        label: 'Plan',
        text: ({ datum }) => ('plan' in datum ? `${datum.plan}` : null),
      },
    ],
  },
});

export function LineChart4() {
  return (
    <Chart
      ariaLabel="Laptops in stock against the plan, January to September"
      definition={definition}
      height={240}
    />
  );
}
