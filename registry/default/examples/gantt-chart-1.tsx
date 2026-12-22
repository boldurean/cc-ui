import { colorLegend, colorLegendItems, defineChart, rect, ruleX } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const day = (date: string) => new Date(`2026-${date}T00:00:00Z`);
const short = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });

const tasks = [
  { task: 'Plan the racks', state: 'Done', start: day('11-02'), end: day('11-09') },
  { task: 'Order servers', state: 'Done', start: day('11-06'), end: day('11-20') },
  { task: 'Lay cables', state: 'In work', start: day('11-16'), end: day('11-30') },
  { task: 'Build in servers', state: 'In work', start: day('11-23'), end: day('12-07') },
  { task: 'Test the network', state: 'Next', start: day('12-05'), end: day('12-14') },
  { task: 'Move the data', state: 'Next', start: day('12-12'), end: day('12-21') },
];

const definition = defineChart({
  marks: [
    rect(tasks, {
      x1: 'start',
      x2: 'end',
      y: 'task',
      color: 'state',
      key: 'task',
      inset: 0,
      radius: 4,
    }),
    decorative(ruleX([day('11-27')], { stroke: 'var(--foreground)', strokeDasharray: '3 3' })),
  ],
  scales: {
    x: {
      scale: scaleUtc,
      grid: true,
      axis: {
        ticks: {
          values: [day('11-02'), day('11-16'), day('11-30'), day('12-14')],
          format: (date) => short.format(date),
        },
      },
    },
    y: { scale: () => scaleBand<string>().padding(0.45) },
  },
  color: {
    domain: ['Done', 'In work', 'Next'],
    range: ['var(--chart-teal)', 'var(--chart-petrol)', 'var(--chart-gray)'],
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'task', label: 'Task' },
      { id: 'start', label: 'Start', text: ({ datum }) => short.format(datum.start) },
      { id: 'end', label: 'End', text: ({ datum }) => short.format(datum.end) },
    ],
  },
});

export function GanttChart1() {
  return (
    <Chart
      ariaLabel="Plan for a new server room. The dashed line is today, November 27"
      definition={definition}
      height={300}
    />
  );
}
