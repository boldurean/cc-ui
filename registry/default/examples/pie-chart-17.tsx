import { defineChart } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const dialOf = (share: number) => {
  const color = share > 90 ? 'var(--chart-orange)' : 'var(--chart-petrol)';

  return defineChart({
    marks: [
      polar({
        radiusRatio: 1,
        scales: { angle: null, radius: null },
        marks: [
          radialArc(
            pie(
              [
                { id: 'used', share },
                { id: 'free', share: 100 - share },
              ],
              { value: 'share', startAngle: -0.6 * Math.PI, endAngle: 0.6 * Math.PI }
            ),
            {
              innerRadius: ({ radius }) => radius * 0.82,
              cornerRadius: 4,
              fill: ({ id }) => (id === 'used' ? color : 'var(--muted)'),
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
};

const parts = [
  { part: 'Processor', share: 41 },
  { part: 'Memory', share: 78 },
  { part: 'Disk', share: 94 },
  { part: 'Network', share: 22 },
].map((row) => ({ ...row, definition: dialOf(row.share) }));

export function PieChart17() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>SRV-02, right now</FrameTitle>
        <Badge variant="warning">Disk almost full</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <ul className="grid @lg:grid-cols-4 grid-cols-2 gap-x-4 gap-y-6">
          {parts.map(({ part, share, definition }) => (
            <li className="grid justify-items-center gap-3" key={part}>
              {/* The empty lower part of the circle is cut off. */}
              <div className="relative h-19 w-28 overflow-hidden">
                <Chart
                  ariaLabel={`${part}, ${share}% in use`}
                  definition={definition}
                  height={112}
                  initialWidth={112}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 text-center font-semibold text-xl tabular-nums"
                >
                  {share}%
                </span>
              </div>
              <span className="text-muted-foreground text-sm">{part}</span>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
