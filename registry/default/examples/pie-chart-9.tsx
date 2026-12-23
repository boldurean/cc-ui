import { defineChart } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const sites = [
  { site: 'Dublin', done: 201, all: 214 },
  { site: 'Leeds', done: 115, all: 131 },
  { site: 'Bristol', done: 62, all: 98 },
  { site: 'Cork', done: 62, all: 62 },
];

const ringOf = (done: number, all: number) =>
  defineChart({
    marks: [
      polar({
        scales: { angle: null, radius: null },
        marks: [
          radialArc(
            pie(
              [
                { id: 'done', laptops: done },
                { id: 'open', laptops: all - done },
              ],
              { value: 'laptops' }
            ),
            {
              innerRadius: ({ radius }) => radius * 0.78,
              fill: ({ id }) => (id === 'done' ? 'var(--chart-petrol)' : 'var(--muted)'),
              key: 'id',
            }
          ),
        ],
      }),
    ],
    scales: { x: null, y: null },
    margin: 0,
    focus: focusDisabled,
    keyboard: false,
  });
const rings = sites.map((row) => ({
  ...row,
  share: Math.round((row.done / row.all) * 100),
  definition: ringOf(row.done, row.all),
}));

export function PieChart9() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>December update</FrameTitle>
        <FrameDescription>Laptops that have it, by site</FrameDescription>
      </FrameHeader>
      <FramePanel className="p-4">
        <ul className="grid @lg:grid-cols-4 grid-cols-2 gap-4">
          {rings.map(({ site, done, all, share, definition }) => (
            <li className="grid justify-items-center gap-2 text-center text-sm" key={site}>
              <div className="relative w-24">
                <Chart
                  ariaLabel={`${site}: ${done} of ${all} laptops have the update`}
                  definition={definition}
                  height={96}
                  initialWidth={96}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-content-center font-semibold text-lg tabular-nums"
                >
                  {share}%
                </span>
              </div>
              <div>
                <p className="font-medium">{site}</p>
                <p className="text-muted-foreground">
                  {done === all ? 'All done' : `${all - done} to go`}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
