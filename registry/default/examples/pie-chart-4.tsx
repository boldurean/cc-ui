import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { polar, radialBarAngle } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const goals = [
  { goal: 'Laptops renewed', done: 86 },
  { goal: 'Disks encrypted', done: 97 },
  { goal: 'Updates installed', done: 64 },
];

const scales = {
  angle: { scale: scaleLinear().domain([0, 100]) },
  radius: {
    scale: () => scaleBand<string>().padding(0.2),
    range: [
      ({ radius }: { radius: number }) => radius * 0.4,
      ({ radius }: { radius: number }) => radius,
    ] as const,
  },
};

const definition = defineChart({
  marks: [
    decorative(
      polar({
        scales,
        marks: [
          radialBarAngle(goals, {
            angle: () => 100,
            radius: 'goal',
            fill: 'var(--muted)',
            cornerRadius: 'full',
          }),
        ],
      })
    ),
    polar({
      scales,
      marks: [
        radialBarAngle(goals, {
          angle: 'done',
          radius: 'goal',
          color: 'goal',
          cornerRadius: 'full',
          states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    legend: colorLegend({
      items: colorLegendItems({ justify: 'center', gap: 16 }),
      placement: 'bottom',
    }),
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'goal', label: 'Goal' },
      { id: 'done', label: 'Done', text: ({ datum }) => `${datum.done}%` },
    ],
  },
});

export function PieChart4() {
  return <Chart ariaLabel="Three goals of the year" definition={definition} height={280} />;
}
