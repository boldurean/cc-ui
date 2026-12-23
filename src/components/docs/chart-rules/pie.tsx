import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const legend = colorLegend({
  items: colorLegendItems({ justify: 'center', gap: 12 }),
  placement: 'bottom',
});

type Slice = { kind: string; count: number };
const pieOf = (slices: readonly Slice[]) =>
  defineChart({
    marks: [
      polar({
        scales: { angle: null, radius: null },
        marks: [
          radialArc(pie(slices, { value: 'count' }), {
            innerRadius: 0,
            color: 'kind',
            key: 'kind',
            stroke: 'var(--background)',
            strokeWidth: 2,
          }),
        ],
      }),
    ],
    scales: { x: null, y: null },
    color: { legend },
    ...still,
  });
const big = [
  { kind: 'Laptops', count: 52 },
  { kind: 'Screens', count: 27 },
];
const manySlices = pieOf([
  ...big,
  { kind: 'Phones', count: 7 },
  { kind: 'Docks', count: 5 },
  { kind: 'Mice', count: 5 },
  { kind: 'Cables', count: 4 },
]);
const fewSlices = pieOf([...big, { kind: 'Other', count: 21 }]);

export const ManySlices = () => (
  <Chart ariaLabel="A pie with six parts" className="w-full" definition={manySlices} height={210} />
);
export const FewSlices = () => (
  <Chart
    ariaLabel="A pie with three parts"
    className="w-full"
    definition={fewSlices}
    height={210}
  />
);
