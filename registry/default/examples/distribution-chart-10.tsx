import { defineChart, rect, ruleX, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const long = 14;
const middle = 6;
const steps = [14, 38, 52, 41, 27, 16, 9, 6, 4, 3].map((calls, index) => ({
  from: index * 2,
  to: index * 2 + 2,
  calls,
  length: index * 2 < long ? 'Usual' : 'Very long',
}));
const sumOf = (rows: typeof steps) => rows.reduce((sum, { calls }) => sum + calls, 0);

const definition = defineChart({
  marks: [
    rect(steps, {
      x1: 'from',
      x2: 'to',
      y1: () => 0,
      y2: 'calls',
      color: 'length',
      inset: 1,
      radius: 3,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    ruleX([middle], { stroke: 'var(--foreground)', strokeDasharray: '4 3' }),
    decorative(
      text([{ at: middle, top: 57 }], {
        x: 'at',
        y: 'top',
        text: () => `Middle, ${middle} min`,
        anchor: 'start',
        dx: 8,
        fontSize: 12,
        fontWeight: 600,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 20]),
      axis: { ticks: { values: [0, 5, 10, 15, 20], format: (minutes) => `${minutes} min` } },
    },
    y: {
      scale: scaleLinear().domain([0, 60]),
      grid: true,
      axis: { ticks: { values: [0, 20, 40, 60] } },
    },
  },
  color: {
    domain: ['Usual', 'Very long'],
    range: ['var(--chart-petrol)', 'var(--chart-orange)'],
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'length', label: 'Length', text: ({ datum }) => `${datum.from} to ${datum.to} min` },
      { field: 'calls', label: 'Calls' },
    ],
  },
});

export function DistributionChart10() {
  const veryLong = sumOf(steps.filter(({ from }) => from >= long));

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>How long calls take</FrameTitle>
        <Badge variant="secondary">{sumOf(steps)} calls</Badge>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_12rem] items-center gap-x-6 gap-y-4 p-4">
        <Chart
          ariaLabel={`How long ${sumOf(steps)} calls took. Half of them were over after ${middle} minutes`}
          definition={definition}
          height={230}
          initialWidth={416}
        />
        <div className="grid gap-4 text-muted-foreground text-sm">
          <p>
            <span className="block font-bold text-2xl text-foreground tabular-nums">
              {veryLong}
            </span>
            took longer than {long} min
          </p>
          <p>Most of them were about Wi-Fi. A short guide would help.</p>
        </div>
      </FramePanel>
    </Frame>
  );
}
