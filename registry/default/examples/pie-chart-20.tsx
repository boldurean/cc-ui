import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { polar, radialBarAngle } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const halls = [
  { hall: 'Hall 1', share: 82 },
  { hall: 'Hall 2', share: 61 },
  { hall: 'Hall 3', share: 45 },
  { hall: 'Hall 4', share: 27 },
].map((row) => ({
  ...row,
  color: row.share > 80 ? 'var(--chart-orange)' : 'var(--chart-petrol)',
}));

// The first ring is the outer one, so the rings and the list have the same order.
const scales = {
  angle: { scale: scaleLinear().domain([0, 100]) },
  radius: {
    scale: () => scaleBand<string>().padding(0.28),
    range: [
      ({ radius }: { radius: number }) => radius,
      ({ radius }: { radius: number }) => radius * 0.3,
    ] as const,
  },
};

const definition = defineChart({
  marks: [
    decorative(
      polar({
        scales,
        marks: [
          radialBarAngle(halls, {
            angle: () => 100,
            radius: 'hall',
            fill: 'var(--chart-petrol)',
            fillOpacity: 0.1,
          }),
        ],
      })
    ),
    polar({
      scales,
      marks: [
        radialBarAngle(halls, {
          angle: 'share',
          radius: 'hall',
          fill: ({ color }) => color,
          states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'hall', label: 'Hall' },
      { id: 'share', label: 'Full', text: ({ datum }) => `${datum.share}%` },
    ],
  },
});

export function PieChart20() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-x-10 gap-y-5">
      <Chart
        ariaLabel="How full four halls are. Hall 1 is the fullest, with 82%"
        className="w-55"
        definition={definition}
        height={220}
        initialWidth={220}
      />
      <ul className="grid gap-2 text-sm">
        {halls.map(({ hall, share, color }) => (
          <li className="flex items-center gap-2" key={hall}>
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            {hall}
            <span className="ms-4 font-medium tabular-nums">{share}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
