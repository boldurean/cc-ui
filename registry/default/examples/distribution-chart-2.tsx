import { defineChart } from '@tanstack/charts';
import { boxX } from '@tanstack/charts/box';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const hours = {
  Hardware: [9, 14, 18, 21, 24, 26, 29, 31, 33, 36, 41, 47, 58, 92],
  Network: [3, 5, 7, 9, 11, 12, 14, 16, 18, 21, 25, 31, 38, 44],
  Accounts: [1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14, 19, 36],
  Printers: [6, 11, 15, 19, 27, 34, 38, 43, 49, 52, 57, 61, 66, 74],
};
const tickets = Object.entries(hours).flatMap(([topic, values]) =>
  values.map((spent, index) => ({ id: `${topic} ${index + 1}`, topic, spent }))
);

const definition = defineChart({
  marks: [
    boxX(tickets, {
      x: 'spent',
      y: 'topic',
      key: 'id',
      fill: 'var(--chart-soft)',
      stroke: 'var(--chart-petrol)',
      strokeWidth: 1.5,
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 100]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value} h` } },
    },
    y: { scale: () => scaleBand<string>().padding(0.5) },
  },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'y', label: 'Topic' },
      {
        id: 'middle',
        label: 'Middle',
        text: ({ datum }) => (datum.kind === 'summary' ? `${datum.median} h` : null),
      },
      {
        id: 'half',
        label: 'Half of all',
        text: ({ datum }) => (datum.kind === 'summary' ? `${datum.q1} to ${datum.q3} h` : null),
      },
      {
        id: 'odd',
        label: 'Odd one',
        text: ({ datum }) => (datum.kind === 'outlier' ? `${datum.value} h` : null),
      },
    ],
  },
});

export function DistributionChart2() {
  return (
    <Chart
      ariaLabel="Hours until a ticket is closed, by topic"
      definition={definition}
      height={260}
    />
  );
}
