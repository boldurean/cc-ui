import { defineChart, dot, lineY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ranks = {
  Dublin: [1, 1, 2, 3, 3, 2],
  Cork: [4, 3, 3, 2, 2, 3],
  Bristol: [3, 4, 4, 4, 4, 4],
  Leeds: [2, 2, 1, 1, 1, 1],
};
const places = Object.entries(ranks).flatMap(([site, list]) =>
  list.map((place, index) => ({ site, place, month: months.at(index) ?? '' }))
);
const leader = 'Leeds';

const lineOf = (points: typeof places, color: string) => [
  lineY(points, { x: 'month', y: 'place', z: 'site', stroke: color, strokeWidth: 2 }),
  decorative(dot(points, { x: 'month', y: 'place', r: 5, fill: color })),
];

const definition = defineChart({
  marks: [
    ...lineOf(
      places.filter(({ site }) => site !== leader),
      'var(--chart-gray)'
    ),
    ...lineOf(
      places.filter(({ site }) => site === leader),
      'var(--chart-petrol)'
    ),
    decorative(
      text(
        places.filter(({ month }) => month === 'Dec'),
        {
          x: 'month',
          y: 'place',
          text: 'site',
          anchor: 'start',
          dx: 12,
          fontSize: 12,
          fontWeight: 500,
        }
      )
    ),
  ],
  scales: {
    x: { scale: () => scalePoint<string>().domain(months) },
    // The first place stands at the top.
    y: { scale: scaleLinear().domain([4.4, 1]), axis: { ticks: { values: [1, 2, 3, 4] } } },
  },
  margin: { top: 12, right: 56 },
  focus: 'group-x',
  tooltip,
});

export function LineChart19() {
  return (
    <Chart
      ariaLabel="Place of four sites from July to December. Leeds is first since September"
      definition={definition}
      height={260}
    />
  );
}
