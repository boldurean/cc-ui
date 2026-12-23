import { colorLegend, colorLegendItems, defineChart, rect } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

// Hours count on after midnight, so 25 is 1:00 in the morning.
const steps = [
  { server: 'SRV-02 Files', kind: 'Backup', from: 22, to: 24.5 },
  { server: 'SRV-02 Files', kind: 'Update', from: 24.5, to: 25.25 },
  { server: 'SRV-06 Database', kind: 'Backup', from: 22.5, to: 26 },
  { server: 'SRV-06 Database', kind: 'Update', from: 26, to: 27.5 },
  { server: 'SRV-04 Website', kind: 'Update', from: 27.5, to: 28 },
  { server: 'SRV-01 Mail', kind: 'Backup', from: 23, to: 25 },
  { server: 'SRV-01 Mail', kind: 'Update', from: 28, to: 28.75 },
];
const clock = (hour: number) =>
  `${String(Math.floor(hour) % 24).padStart(2, '0')}:${String((hour % 1) * 60).padStart(2, '0')}`;

const definition = defineChart({
  marks: [
    rect(steps, {
      x1: 'from',
      x2: 'to',
      y: 'server',
      key: ({ server, kind }) => `${server} ${kind}`,
      color: 'kind',
      inset: 1,
      radius: 4,
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([22, 30]),
      grid: true,
      axis: { ticks: { values: [22, 24, 26, 28, 30], format: clock } },
    },
    y: { scale: () => scaleBand<string>().padding(0.4) },
  },
  color: {
    domain: ['Backup', 'Update'],
    range: ['var(--chart-petrol)', 'var(--chart-amber)'],
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  margin: { left: 98 },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'server', label: 'Server' },
      { field: 'kind', label: 'Step' },
      {
        id: 'time',
        label: 'Time',
        text: ({ datum }) => `${clock(datum.from)} to ${clock(datum.to)}`,
      },
    ],
  },
});

export function GanttChart4() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Work on the servers tonight</FrameTitle>
        <Badge variant="outline">Done by 04:45</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Backups and updates of four servers between 22:00 and 04:45"
          definition={definition}
          height={230}
        />
      </FramePanel>
    </Frame>
  );
}
