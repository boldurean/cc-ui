import { defineChart, dot } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const laptops = [
  [0.4, 96],
  [0.8, 94],
  [1.1, 97],
  [1.3, 91],
  [1.6, 93],
  [1.9, 88],
  [2.1, 90],
  [2.3, 84],
  [2.6, 86],
  [2.8, 79],
  [3.1, 82],
  [3.3, 74],
  [3.6, 77],
  [3.8, 71],
  [4.1, 73],
  [4.3, 62],
  [4.6, 66],
  [4.8, 58],
  [5.1, 61],
  [5.4, 49],
  [5.7, 54],
  [6.1, 43],
].map(([age = 0, health = 0], index) => ({ id: `LT-${1040 + index}`, age, health }));

const definition = defineChart({
  marks: [dot(laptops, { x: 'age', y: 'health', r: 4.5, fillOpacity: 0.8 })],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 7]),
      axis: { label: 'Age in years', ticks: { count: 7 } },
    },
    y: {
      scale: scaleLinear().domain([30, 100]),
      grid: true,
      axis: { ticks: { count: 4, format: (value) => `${value}%` } },
    },
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'id', label: 'Laptop' },
      'x',
      { channel: 'y', label: 'Battery', text: ({ yValue }) => `${yValue}%` },
    ],
  },
});

export function ScatterChart1() {
  return (
    <Chart ariaLabel="Battery health of 22 laptops by age" definition={definition} height={260} />
  );
}
