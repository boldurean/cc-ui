import { colorLegend, colorLegendItems, defineChart, rect } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { mosaicY } from '@tanstack/charts/transform/mosaic';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

// A wide column is a site with many laptops. The height shows how old they are.
const laptops = {
  Dublin: [148, 96, 41],
  Leeds: [82, 74, 63],
  Cork: [51, 22, 12],
  Bristol: [18, 26, 31],
};
const ages = ['Up to 2 years', '2 to 4 years', 'Older'];
const parts = mosaicY(
  Object.entries(laptops).flatMap(([site, counts]) =>
    counts.map((count, index) => ({ site, count, age: ages.at(index) ?? '' }))
  ),
  { x: 'site', y: 'age', value: 'count', yOrder: ages }
);
const middles = Object.keys(laptops).map((site) => ({
  site,
  middle: parts.find(({ xValue }) => xValue === site)?.x ?? 0,
}));

const definition = defineChart({
  marks: [
    rect(parts, {
      x1: 'x1',
      x2: 'x2',
      y1: 'y1',
      y2: 'y2',
      color: 'age',
      inset: 1,
      radius: 3,
      states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 1]),
      axis: {
        ticks: {
          values: middles.map(({ middle }) => middle),
          format: (value) => middles.find(({ middle }) => middle === value)?.site ?? '',
        },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 1]),
      axis: { ticks: { count: 4, format: (value) => `${Math.round(value * 100)}%` } },
    },
  },
  color: {
    domain: ages,
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'site', label: 'Site' },
      { field: 'age', label: 'Age' },
      { field: 'count', label: 'Laptops' },
    ],
  },
});

export function Treemap3() {
  return (
    <Chart
      ariaLabel="Laptops by site and by age. Wide columns are sites with many laptops"
      definition={definition}
      height={280}
    />
  );
}
