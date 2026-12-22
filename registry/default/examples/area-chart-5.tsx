import { areaY, defineChart, lineY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

// Half of all tickets lie between low and high, nine of ten between fast and slow.
const waiting = [
  { month: 'Jul', fast: 2, low: 6, middle: 11, high: 19, slow: 38 },
  { month: 'Aug', fast: 2, low: 7, middle: 13, high: 22, slow: 43 },
  { month: 'Sep', fast: 1, low: 5, middle: 10, high: 17, slow: 33 },
  { month: 'Oct', fast: 1, low: 4, middle: 8, high: 14, slow: 29 },
  { month: 'Nov', fast: 2, low: 5, middle: 9, high: 15, slow: 27 },
  { month: 'Dec', fast: 1, low: 3, middle: 6, high: 11, slow: 21 },
];

const definition = defineChart({
  marks: [
    decorative(areaY(waiting, { x: 'month', y1: 'fast', y2: 'slow', fillOpacity: 0.12 })),
    decorative(areaY(waiting, { x: 'month', y1: 'low', y2: 'high', fillOpacity: 0.24 })),
    lineY(waiting, { x: 'month', y: 'middle' }),
  ],
  scales: {
    x: { scale: () => scalePoint<string>() },
    y: {
      scale: scaleLinear().domain([0, 50]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value} h` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Month' },
      { channel: 'y', label: 'Middle', text: ({ yValue }) => `${yValue} h` },
      { id: 'half', label: 'Half of all', text: ({ datum }) => `${datum.low} to ${datum.high} h` },
      { id: 'most', label: 'Nine of ten', text: ({ datum }) => `${datum.fast} to ${datum.slow} h` },
    ],
  },
});

export function AreaChart5() {
  return (
    <Chart
      ariaLabel="Hours until a ticket is closed: the middle one, half of all and nine of ten"
      definition={definition}
      height={240}
    />
  );
}
