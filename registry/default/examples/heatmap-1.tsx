import { cell, colorLegend, colorLegendItems, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const load = {
  'Room A': [82, 64, 91, 77, 38],
  'Room B': [55, 71, 68, 49, 22],
  'Room C': [31, 44, 59, 62, 17],
  'Room D': [12, 28, 35, 41, 9],
};
const levels = ['Under 20%', '20–39%', '40–59%', '60–79%', '80% or more'];
const shades = [8, 28, 50, 74, 100].map(
  (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
);
const cells = Object.entries(load).flatMap(([room, shares]) =>
  shares.map((share, index) => ({
    room,
    share,
    day: days.at(index) ?? '',
    level: levels.at(Math.min(4, Math.floor(share / 20))),
  }))
);

const definition = defineChart({
  marks: [
    cell(cells, {
      x: 'day',
      y: 'room',
      key: ({ room, day }) => `${room} ${day}`,
      inset: 1,
      radius: 4,
      color: 'level',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(cells, {
        x: 'day',
        y: 'room',
        text: ({ share }) => `${share}%`,
        fill: ({ share }) => (share >= 60 ? 'var(--color-white)' : 'var(--foreground)'),
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().domain(days) },
    y: { scale: scaleBand },
  },
  color: {
    domain: levels,
    range: shades,
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'y', label: 'Room' },
      { channel: 'x', label: 'Day' },
      { id: 'share', label: 'In use', text: ({ datum }) => `${datum.share}%` },
    ],
  },
});

export function Heatmap1() {
  return (
    <Chart
      ariaLabel="How much of the day each meeting room is in use"
      definition={definition}
      height={260}
    />
  );
}
