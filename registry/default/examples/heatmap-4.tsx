import { cell, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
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

const hours = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const week = {
  Mon: [4, 14, 31, 27, 19, 9, 12, 18, 15, 11, 6, 2],
  Tue: [3, 9, 18, 21, 16, 8, 11, 14, 13, 9, 4, 1],
  Wed: [2, 11, 19, 17, 15, 7, 10, 16, 12, 8, 5, 2],
  Thu: [3, 10, 17, 20, 14, 9, 13, 15, 11, 7, 4, 1],
  Fri: [2, 8, 15, 14, 11, 6, 7, 9, 6, 3, 1, 0],
};
const busiest = Math.max(...Object.values(week).flat());
const shades = [6, 26, 48, 72, 100].map(
  (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
);
const levels = shades.map((_, level) => `${level}`);
const slots = Object.entries(week).flatMap(([day, counts]) =>
  counts.map((tickets, index) => ({
    day,
    tickets,
    hour: hours.at(index) ?? 0,
    level: `${Math.ceil((tickets / busiest) * 4)}`,
  }))
);

const definition = defineChart({
  marks: [
    cell(slots, {
      x: 'hour',
      y: 'day',
      key: ({ day, hour }) => `${day} ${hour}`,
      color: 'level',
      inset: 1.5,
      radius: 4,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
  ],
  scales: {
    x: {
      scale: scaleBand<number>().domain(hours),
      axis: { ticks: { values: [7, 9, 11, 13, 15, 17], format: (hour) => `${hour}:00` } },
    },
    y: { scale: scaleBand<string>().domain(Object.keys(week)) },
  },
  color: { domain: levels, range: shades },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'time', label: 'Time', text: ({ datum }) => `${datum.day} ${datum.hour}:00` },
      { field: 'tickets', label: 'Tickets' },
    ],
  },
});

export function Heatmap4() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>When people write to us</FrameTitle>
        <FrameDescription>New tickets by hour, mean of the last four weeks</FrameDescription>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="New tickets by weekday and hour. Monday at 9:00 is the busiest, with 31"
          definition={definition}
          height={210}
        />
      </FramePanel>
      <FrameFooter className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 text-muted-foreground text-sm">
        <span>Monday at 9:00 needs one more person</span>
        <span aria-hidden="true" className="flex items-center gap-1">
          Few
          {shades.map((shade) => (
            <span className="size-3 rounded-xs" key={shade} style={{ backgroundColor: shade }} />
          ))}
          Many
        </span>
      </FrameFooter>
    </Frame>
  );
}
