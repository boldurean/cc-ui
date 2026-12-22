import { barY, colorLegend, colorLegendItems, defineChart, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { Chart } from '@/registry/default/ui/charts';

// The charts of the Do and Don't panels. They only show a rule, so nothing in them can be focused.
const still = { focus: focusDisabled, keyboard: false } as const;
const legend = colorLegend({
  items: colorLegendItems({ justify: 'center', gap: 12 }),
  placement: 'bottom',
});

const sites = [
  { site: 'Dublin', tickets: 96 },
  { site: 'Leeds', tickets: 91 },
  { site: 'Cork', tickets: 84 },
];
const barsFrom = (start: number) =>
  defineChart({
    marks: [
      barY(sites, {
        x: 'site',
        y1: () => start,
        y2: 'tickets',
        maxThickness: 32,
        radius: { end: 4 },
      }),
    ],
    scales: {
      x: { scale: () => scaleBand<string>().padding(0.3) },
      y: { scale: scaleLinear().domain([start, 100]), grid: true, axis: { ticks: { count: 4 } } },
    },
    ...still,
  });
const cutBars = barsFrom(80);
const wholeBars = barsFrom(0);

export const CutBars = () => (
  <Chart ariaLabel="Bars that start at 80" className="w-full" definition={cutBars} height={180} />
);
export const WholeBars = () => (
  <Chart ariaLabel="Bars that start at 0" className="w-full" definition={wholeBars} height={180} />
);

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const load = {
  'RK-01': [42, 51, 48, 63, 71],
  'RK-02': [55, 47, 60, 52, 58],
  'RK-03': [38, 56, 41, 59, 49],
  'RK-04': [61, 44, 53, 46, 64],
  'RK-05': [47, 62, 57, 40, 53],
};
const points = Object.entries(load).flatMap(([site, shares]) =>
  shares.map((share, index) => ({ site, share, day: days.at(index) ?? '' }))
);
const scales = {
  x: { scale: () => scalePoint<string>().domain(days) },
  y: { scale: scaleLinear().domain([30, 80]), grid: true, axis: { ticks: { count: 3 } } },
};
const manyLines = defineChart({
  marks: [lineY(points, { x: 'day', y: 'share', color: 'site' })],
  scales,
  ...still,
});
const oneLine = defineChart({
  marks: [
    lineY(
      points.filter(({ site }) => site !== 'RK-01'),
      { x: 'day', y: 'share', z: 'site', stroke: 'var(--chart-gray)', strokeOpacity: 0.4 }
    ),
    lineY(
      points.filter(({ site }) => site === 'RK-01'),
      { x: 'day', y: 'share', stroke: 'var(--chart-petrol)', strokeWidth: 2.5 }
    ),
  ],
  scales,
  ...still,
});

export const ManyLines = () => (
  <Chart
    ariaLabel="Five lines in five colors"
    className="w-full"
    definition={manyLines}
    height={180}
  />
);
export const OneLine = () => (
  <Chart
    ariaLabel="One strong line and four gray ones"
    className="w-full"
    definition={oneLine}
    height={180}
  />
);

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

const colors = ['petrol', 'orange', 'amber', 'teal', 'sky', 'gray', 'soft'];

/** The colors of charts, as the page's theme shows them. */
export const ChartColors = () => (
  <ol className="not-prose my-6 grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-7">
    {colors.map((name) => (
      <li className="flex min-w-0 flex-col gap-1.5" key={name}>
        <span
          aria-hidden
          className="h-10 rounded-md"
          style={{ backgroundColor: `var(--chart-${name})` }}
        />
        <span className="font-mono text-[11px] text-foreground leading-4">{name}</span>
      </li>
    ))}
  </ol>
);
