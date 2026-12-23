import { defineChart, dot, lineY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const years = [
  { year: '2020', people: 640, tickets: 2.4 },
  { year: '2021', people: 710, tickets: 2.6 },
  { year: '2022', people: 820, tickets: 2.7 },
  { year: '2023', people: 930, tickets: 2.3 },
  { year: '2024', people: 990, tickets: 1.7 },
  { year: '2025', people: 1080, tickets: 1.5 },
  { year: '2026', people: 1150, tickets: 1.1 },
];

const definition = defineChart({
  marks: [
    decorative(
      lineY(years, { x: 'people', y: 'tickets', key: 'year', stroke: 'var(--chart-soft)' })
    ),
    dot(years, { x: 'people', y: 'tickets', key: 'year', r: 4.5 }),
    decorative(
      text(years, {
        x: 'people',
        y: 'tickets',
        text: 'year',
        anchor: 'start',
        dx: 2,
        dy: -14,
        fontSize: 12,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([600, 1200]),
      axis: { label: 'People', ticks: { count: 4 } },
    },
    y: {
      scale: scaleLinear().domain([0, 4]),
      grid: true,
      axis: { label: 'Tickets for each person', ticks: { count: 4 } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'year', label: 'Year' },
      { channel: 'x', label: 'People' },
      { channel: 'y', label: 'Tickets for each' },
    ],
  },
});

export function ScatterChart4() {
  return (
    <Chart
      ariaLabel="People and tickets for each person, from 2020 to 2026"
      definition={definition}
      height={300}
    />
  );
}
