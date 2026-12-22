import { cell, colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const long = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

const levels = ['None', '1–3', '4–7', '8–11', '12 or more'];
const shades = [6, 26, 48, 72, 100].map(
  (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
);

// Half a year of days, from a Monday on. Weekends are quiet.
const days = Array.from({ length: 26 * 7 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 5, 29 + index));
  const wave = Math.abs(Math.sin(index * 1.7) * 9 + Math.sin(index / 11) * 6);
  const alerts = Math.round(index % 7 > 4 ? wave / 5 : wave);
  return {
    date,
    alerts,
    level: levels.at(alerts === 0 ? 0 : Math.min(4, 1 + Math.floor(alerts / 4))),
    week: Math.floor(index / 7),
    day: names.at(index % 7) ?? '',
  };
});
const firstOf = (week: number) => days.at(week * 7)?.date ?? new Date(0);
const monthStarts = days
  .filter(({ date, day }) => day === 'Mon' && date.getUTCDate() <= 7)
  .map(({ week }) => week);

const definition = defineChart({
  marks: [
    cell(days, {
      x: 'week',
      y: 'day',
      key: ({ date }) => date.toISOString(),
      inset: 1.5,
      radius: 3,
      color: 'level',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
  ],
  scales: {
    x: {
      scale: scaleBand<number>().domain(Array.from({ length: 26 }, (_, week) => week)),
      axis: {
        ticks: { values: monthStarts, format: (week) => month.format(firstOf(week)) },
      },
    },
    y: {
      scale: scaleBand<string>().domain(names),
      axis: { ticks: { values: ['Mon', 'Wed', 'Fri'] } },
    },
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
      { id: 'date', label: 'Day', text: ({ datum }) => long.format(datum.date) },
      { field: 'alerts', label: 'Alerts' },
    ],
  },
});

export function Heatmap2() {
  return (
    <Chart
      ariaLabel="Alerts on each day from July to December"
      definition={definition}
      height={200}
    />
  );
}
