import { barX, colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const hours = [
  { hour: '8:00', phone: 42, email: 58 },
  { hour: '10:00', phone: 61, email: 44 },
  { hour: '12:00', phone: 35, email: 21 },
  { hour: '14:00', phone: 48, email: 36 },
  { hour: '16:00', phone: 22, email: 31 },
];
// The left side counts below zero. The axis and the tooltip write the numbers without the minus.
const tickets = hours.flatMap(({ hour, phone, email }) => [
  { hour, way: 'By phone', count: phone, side: -phone },
  { hour, way: 'By email', count: email, side: email },
]);

const definition = defineChart({
  marks: [
    barX(tickets, {
      x: 'side',
      y: 'hour',
      color: 'way',
      maxThickness: 24,
      radius: { end: 4 },
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([-70, 70]),
      grid: true,
      axis: { ticks: { values: [-60, -30, 0, 30, 60], format: (side) => `${Math.abs(side)}` } },
    },
    y: { scale: () => scaleBand<string>().padding(0.3) },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: ['y', 'group', { channel: 'x', text: ({ datum }) => `${datum.count}` }],
  },
});

export function BarChart23() {
  return (
    <Chart
      ariaLabel="Tickets by hour, by phone to the left and by email to the right"
      definition={definition}
      height={260}
    />
  );
}
