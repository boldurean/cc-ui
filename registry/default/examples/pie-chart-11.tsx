import { defineChart } from '@tanstack/charts';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

// The order and the colors are the same in both rings, or people could not compare them.
const ways = [
  { way: 'Chat', before: 22, now: 48, color: 'var(--chart-teal)' },
  { way: 'Mail', before: 31, now: 29, color: 'var(--chart-petrol)' },
  { way: 'Phone', before: 47, now: 23, color: 'var(--chart-amber)' },
];

const ringOf = (year: 'before' | 'now') =>
  defineChart({
    marks: [
      polar({
        scales: { angle: null, radius: null },
        marks: [
          radialArc(
            pie(
              ways.map(({ way, ...shares }) => ({ way, share: shares[year] })),
              { value: 'share' }
            ),
            {
              innerRadius: ({ radius }) => radius * 0.66,
              color: 'way',
              key: 'way',
              stroke: 'var(--background)',
              strokeWidth: 2,
            }
          ),
        ],
      }),
    ],
    scales: { x: null, y: null },
    color: { domain: ways.map(({ way }) => way), range: ways.map(({ color }) => color) },
    margin: 0,
    focusRing: false,
    tooltip: {
      use: tooltip,
      items: [
        { field: 'way', label: 'Way' },
        { id: 'share', label: 'Share', text: ({ datum }) => `${datum.share}%` },
      ],
    },
  });

const rings = [
  { year: 2025, definition: ringOf('before') },
  { year: 2026, definition: ringOf('now') },
];

export function PieChart11() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>How people reach the help desk</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[auto_1fr] items-center gap-x-7 gap-y-5 p-4">
        <ul className="grid grid-cols-2 @xl:justify-start justify-items-center gap-6">
          {rings.map(({ year, definition }) => (
            <li className="relative w-full max-w-37.5" key={year}>
              <Chart
                ariaLabel={`Chat, mail and phone in ${year}`}
                className="@xl:w-37.5"
                definition={definition}
                height={150}
                initialWidth={150}
              />
              <span className="pointer-events-none absolute inset-0 grid place-content-center font-semibold text-xl tabular-nums">
                {year}
              </span>
            </li>
          ))}
        </ul>
        <div className="grid gap-4 text-sm">
          <ul className="grid gap-2">
            {ways.map(({ way, before, now, color }) => (
              <li className="flex items-center gap-2" key={way}>
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                {way}
                <span className="ms-auto text-muted-foreground tabular-nums">
                  {before}% to {now}%
                </span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">Now most people write in the chat.</p>
        </div>
      </FramePanel>
    </Frame>
  );
}
