import { defineChart, rect, ruleX } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const plan = [
  { task: 'Plan', state: 'Done', start: 0, end: 2 },
  { task: 'Order', state: 'Done', start: 1, end: 4 },
  { task: 'Cables', state: 'In work', start: 3, end: 6 },
  { task: 'Servers', state: 'In work', start: 4.5, end: 8 },
  { task: 'Test', state: 'Next', start: 7.5, end: 10 },
];
const order = ['Servers', 'Plan', 'Test', 'Order', 'Cables'];
const mixedUp = order.flatMap((name) => plan.filter(({ task }) => task === name));
const today = 5.5;

type Tasks = typeof plan;
const planOf = (tasks: Tasks, paint: 'task' | 'state', now: readonly number[]) =>
  defineChart({
    marks: [
      rect(tasks, {
        x1: 'start',
        x2: 'end',
        y: 'task',
        color: paint,
        key: 'task',
        inset: 0,
        radius: 4,
      }),
      ruleX(now, { stroke: 'var(--foreground)', strokeDasharray: '3 3' }),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 10]),
        grid: true,
        axis: { ticks: { values: [0, 5, 10], format: (week) => `Week ${week}` } },
      },
      y: { scale: () => scaleBand<string>().padding(0.4) },
    },
    color:
      paint === 'state'
        ? {
            domain: ['Done', 'In work', 'Next'],
            range: ['var(--chart-teal)', 'var(--chart-petrol)', 'var(--chart-gray)'],
          }
        : {},
    ...still,
  });
const loosePlan = planOf(mixedUp, 'task', []);
const sortedPlan = planOf(plan, 'state', [today]);

export const LoosePlan = () => (
  <Chart
    ariaLabel="Tasks in no order, each in a color of its own"
    className="w-full"
    definition={loosePlan}
    height={190}
  />
);
export const SortedPlan = () => (
  <Chart
    ariaLabel="Tasks sorted by their start, with a line for today"
    className="w-full"
    definition={sortedPlan}
    height={190}
  />
);
