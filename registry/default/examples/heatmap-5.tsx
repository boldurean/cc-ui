import { cell, colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

// Only the days on which something went wrong. All others were fine.
const troubles = {
  Mail: { 6: 'Slow' },
  Files: { 13: 'Slow', 14: 'Down', 15: 'Slow' },
  Website: {},
  Phones: { 14: 'Down', 21: 'Slow' },
} satisfies Record<string, Record<number, string>>;
const services = Object.keys(troubles);
const dates = Array.from({ length: 22 }, (_, index) => index + 1);
const days = Object.entries(troubles).flatMap(([service, bad]) =>
  dates.map((date) => ({ service, date, state: (bad as Record<number, string>)[date] ?? 'Fine' }))
);

const definition = defineChart({
  marks: [
    cell(days, {
      x: 'date',
      y: 'service',
      key: ({ service, date }) => `${service} ${date}`,
      color: 'state',
      inset: 2,
      radius: 3,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
  ],
  scales: {
    x: {
      scale: scaleBand<number>().domain(dates),
      axis: { ticks: { values: [1, 8, 15, 22], format: (date) => `Dec ${date}` } },
    },
    y: { scale: scaleBand<string>().domain(services) },
  },
  color: {
    domain: ['Fine', 'Slow', 'Down'],
    range: ['var(--chart-teal)', 'var(--chart-amber)', 'var(--chart-orange)'],
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'service', label: 'Service' },
      { id: 'date', label: 'Day', text: ({ datum }) => `Dec ${datum.date}` },
      { field: 'state', label: 'State' },
    ],
  },
});

export function Heatmap5() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Services in December</FrameTitle>
        <Badge variant="success">All fine today</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="State of four services on each day. Files and Phones were down on December 14"
          definition={definition}
          height={190}
        />
      </FramePanel>
    </Frame>
  );
}
