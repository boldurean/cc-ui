import { defineChart } from '@tanstack/charts';
import { boxY } from '@tanstack/charts/box';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const minutes = {
  '8:00': [1, 2, 2, 3, 3, 4, 5, 6, 7],
  '9:00': [2, 3, 4, 5, 6, 7, 8, 10, 12],
  '10:00': [1, 2, 3, 3, 4, 5, 6, 7, 9],
  '11:00': [1, 1, 2, 3, 3, 4, 4, 6, 7],
  '12:00': [4, 6, 8, 9, 11, 13, 15, 18, 22],
  '13:00': [3, 5, 6, 8, 9, 10, 12, 14, 17],
  '14:00': [1, 2, 3, 4, 4, 5, 6, 7, 9],
  '15:00': [1, 2, 2, 3, 3, 4, 5, 5, 6],
  '16:00': [0.5, 1, 1, 2, 2, 3, 3, 4, 5],
};
const calls = Object.entries(minutes).flatMap(([hour, values]) =>
  values.map((spent, index) => ({ id: `${hour} ${index + 1}`, hour, spent }))
);

const definition = defineChart({
  marks: [
    boxY(calls, {
      x: 'hour',
      y: 'spent',
      key: 'id',
      fill: 'var(--chart-soft)',
      stroke: 'var(--chart-petrol)',
      strokeWidth: 1.5,
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.5) },
    y: {
      scale: scaleLinear().domain([0, 25]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `${value} min` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Hour' },
      {
        id: 'middle',
        label: 'Middle',
        text: ({ datum }) => (datum.kind === 'summary' ? `${datum.median} min` : null),
      },
    ],
  },
});

export function DistributionChart9() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>Waiting on the phone, by hour</FrameTitle>
        <FrameDescription>The box holds the middle half of all calls</FrameDescription>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="How long people wait on the phone, by hour. At 12:00 it takes longest"
          definition={definition}
          height={200}
        />
      </FramePanel>
      <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
        At 12:00 people wait the longest
      </FrameFooter>
    </Frame>
  );
}
