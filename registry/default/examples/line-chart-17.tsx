import { defineChart, lineY, ruleX, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const update = 12 * 60;
const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

// Seconds, one number for every five minutes.
const seconds = [
  1.9, 1.8, 1.9, 2.0, 1.8, 1.9, 2.1, 2.0, 1.8, 2.1, 2.0, 2.1, 1.9, 2.0, 1.9, 2.0, 1.8, 1.9, 2.0,
  1.9, 1.8, 1.9, 1.8, 1.9, 1.4, 1.2, 1.0, 0.8, 0.8, 0.7, 0.8, 0.8, 0.9, 0.8, 0.8, 0.8, 0.9, 0.8,
  0.7, 0.8, 0.8, 0.9, 0.8, 0.8, 0.8, 0.7, 0.8, 0.8, 0.8,
].map((spent, index) => ({ time: 10 * 60 + index * 5, spent }));

const definition = defineChart({
  marks: [
    ruleX([update], { stroke: 'var(--foreground)', strokeDasharray: '3 3' }),
    lineY(seconds, { x: 'time', y: 'spent', stroke: 'var(--chart-petrol)' }),
    decorative(
      text([{ time: update, spent: 2.75 }], {
        x: 'time',
        y: 'spent',
        text: () => 'Update, 12:00',
        anchor: 'start',
        dx: 8,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([10 * 60, 14 * 60]),
      axis: { ticks: { values: [600, 660, 720, 780, 840], format: clock } },
    },
    y: {
      scale: scaleLinear().domain([0, 3]),
      grid: true,
      axis: { ticks: { values: [0, 1, 2, 3], format: (spent) => `${spent} s` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { id: 'time', label: 'Time', text: ({ datum }) => clock(datum.time) },
      { id: 'spent', label: 'Opens in', text: ({ datum }) => `${datum.spent.toFixed(1)} s` },
    ],
  },
});

const Fact = ({ name, value }: { name: string; value: string }) => (
  <div>
    <dt className="text-muted-foreground text-sm">{name}</dt>
    <dd className="font-bold text-2xl tabular-nums">{value}</dd>
  </div>
);

export function LineChart17() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>How long the intranet takes to open</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] items-center gap-x-6 gap-y-4 p-4">
        <Chart
          ariaLabel="Seconds until the intranet opens. It went from 1.9 to 0.8 after the update at 12:00"
          definition={definition}
          height={230}
          initialWidth={426}
        />
        <div className="grid gap-4">
          <dl className="grid @xl:grid-cols-1 grid-cols-2 gap-4">
            <Fact name="Before" value="1.9 s" />
            <Fact name="After" value="0.8 s" />
          </dl>
          <p className="text-muted-foreground text-sm">Pages open more than twice as fast.</p>
        </div>
      </FramePanel>
    </Frame>
  );
}
