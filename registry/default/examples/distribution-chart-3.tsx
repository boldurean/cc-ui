import { colorLegend, colorLegendItems, defineChart, dot } from '@tanstack/charts';
import { dodgeY } from '@tanstack/charts/dodge';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const months = [
  2, 5, 7, 8, 11, 12, 12, 13, 14, 15, 16, 17, 18, 18, 19, 19, 20, 21, 21, 22, 22, 23, 23, 24, 24,
  24, 25, 25, 26, 26, 27, 28, 28, 29, 30, 31, 32, 33, 34, 36, 36, 37, 38, 41, 42, 44, 47, 48, 52,
  57, 61,
];
const laptops = months.map((age, index) => ({
  id: `LT-${2010 + index}`,
  age,
  state: age > 48 ? 'Time for a new one' : 'Fine',
}));

const definition = defineChart({
  marks: [
    dot(laptops, {
      x: 'age',
      key: 'id',
      r: 5,
      layout: dodgeY({ anchor: 'middle', padding: 1 }),
      color: 'state',
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 64]),
      grid: true,
      axis: { ticks: { values: [0, 12, 24, 36, 48, 60], format: (value) => `${value / 12} y` } },
    },
    y: null,
  },
  color: {
    domain: ['Fine', 'Time for a new one'],
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'id', label: 'Laptop' },
      { id: 'age', label: 'Age', text: ({ datum }) => `${datum.age} months` },
    ],
  },
});

export function DistributionChart3() {
  return (
    <Chart
      ariaLabel="Age of 51 laptops, and which ones are older than four years"
      definition={definition}
      height={200}
    />
  );
}
