import { barX, defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tickX } from '@tanstack/charts/tick';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const goals = [
  { goal: 'First answer', done: 82, plan: 80 },
  { goal: 'Solved in a day', done: 64, plan: 75 },
  { goal: 'Uptime', done: 96, plan: 95 },
  { goal: 'Happy people', done: 88, plan: 90 },
];

const definition = defineChart({
  marks: [
    decorative(
      barX(goals, {
        x: () => 100,
        y: 'goal',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.1,
        maxThickness: 18,
        radius: 4,
      })
    ),
    barX(goals, {
      x: 'done',
      y: 'goal',
      fill: ({ done, plan }) => (done < plan ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      maxThickness: 8,
      radius: 3,
    }),
    decorative(
      tickX(goals, {
        x: 'plan',
        y: 'goal',
        key: 'goal',
        stroke: 'var(--foreground)',
        strokeWidth: 2,
        length: 26,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 100]),
      axis: { ticks: { values: [0, 50, 100], format: (share) => `${share}%` } },
    },
    y: { scale: () => scaleBand<string>().padding(0.2) },
  },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'goal', label: 'Goal' },
      { id: 'plan', label: 'Promised', text: ({ datum }) => `${datum.plan}%` },
      { id: 'done', label: 'Done', text: ({ datum }) => `${datum.done}%` },
    ],
  },
});

export function BarChart24() {
  return (
    <Chart
      ariaLabel="Four goals. Solved in a day and Happy people are not there yet"
      definition={definition}
      height={220}
    />
  );
}
