import { defineChart, rect, ruleX } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { tooltip } from '@tanstack/charts/tooltip';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const day = (date: string) => new Date(`${date}T00:00:00Z`);
const short = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const today = day('2026-12-22');

const shifts = [
  { person: 'Tim Collins', start: '2026-12-14', end: '2026-12-21' },
  { person: 'Michael Lever', start: '2026-12-21', end: '2026-12-28' },
  { person: 'Anton Klymko', start: '2026-12-28', end: '2027-01-04' },
  { person: 'Anthony Quane', start: '2027-01-04', end: '2027-01-11' },
  { person: 'Tim Collins', start: '2027-01-11', end: '2027-01-18' },
].map(({ person, start, end }) => ({
  person,
  start: day(start),
  end: day(end),
  state: day(start) <= today && today < day(end) ? 'Now' : 'Other',
}));

const definition = defineChart({
  marks: [
    rect(shifts, {
      x1: 'start',
      x2: 'end',
      y: 'person',
      key: ({ start }) => start.toISOString(),
      color: 'state',
      inset: 1,
      radius: 4,
    }),
    ruleX([today], { stroke: 'var(--foreground)', strokeDasharray: '3 3' }),
  ],
  scales: {
    x: {
      scale: scaleUtc,
      grid: true,
      axis: {
        ticks: {
          values: ['2026-12-14', '2026-12-28', '2027-01-11'].map(day),
          format: (date) => short.format(date),
        },
      },
    },
    y: { scale: () => scaleBand<string>().padding(0.4) },
  },
  color: { domain: ['Now', 'Other'], range: ['var(--chart-petrol)', 'var(--chart-soft)'] },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'person', label: 'On call' },
      { id: 'start', label: 'From', text: ({ datum }) => short.format(datum.start) },
      { id: 'end', label: 'Until', text: ({ datum }) => short.format(datum.end) },
    ],
  },
});

export function GanttChart3() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>On call</FrameTitle>
        <FrameDescription>Every week from Monday to Monday</FrameDescription>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Who is on call from December 14 to January 18. Michael Lever is on call today"
          definition={definition}
          height={210}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 text-sm">
        <span>
          <span className="font-medium">Michael Lever</span>{' '}
          <span className="text-muted-foreground">until December 28</span>
        </span>
        <Button size="sm" variant="outline">
          Swap a week
        </Button>
      </FrameFooter>
    </Frame>
  );
}
