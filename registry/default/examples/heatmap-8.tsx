import { cell, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { tooltip } from '@tanstack/charts/tooltip';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const week = {
  Mon: [
    5, 47, 40, 10, 9, 13, 20, 26, 44, 65, 87, 95, 92, 98, 93, 81, 67, 41, 26, 13, 13, 10, 11, 9,
  ],
  Tue: [6, 42, 44, 5, 8, 12, 23, 31, 43, 64, 80, 93, 98, 97, 90, 83, 64, 46, 24, 12, 13, 12, 8, 10],
  Wed: [6, 40, 42, 6, 13, 13, 18, 32, 45, 62, 81, 89, 92, 90, 93, 77, 60, 38, 25, 12, 10, 8, 8, 10],
  Thu: [
    7, 39, 41, 11, 8, 15, 16, 25, 47, 64, 79, 90, 91, 92, 90, 80, 63, 46, 27, 11, 11, 12, 12, 12,
  ],
  Fri: [
    13, 40, 40, 10, 9, 17, 15, 26, 45, 68, 81, 93, 97, 97, 88, 82, 59, 38, 24, 14, 11, 14, 9, 14,
  ],
  Sat: [7, 46, 48, 6, 5, 12, 9, 10, 19, 16, 21, 26, 26, 19, 23, 24, 15, 17, 15, 8, 9, 12, 12, 13],
  Sun: [6, 2, 3, 3, 1, 2, 15, 8, 11, 20, 21, 26, 27, 23, 20, 19, 22, 15, 8, 10, 7, 9, 12, 12],
};
const hours = Array.from({ length: 24 }, (_, hour) => hour);
const steps = [20, 40, 60, 80, 101];
const shades = [8, 28, 50, 74, 100].map(
  (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
);
const cells = Object.entries(week).flatMap(([day, loads]) =>
  loads.map((load, hour) => ({
    day,
    hour,
    load,
    level: `${steps.findIndex((top) => load < top)}`,
  }))
);

const definition = defineChart({
  marks: [
    cell(cells, {
      x: 'hour',
      y: 'day',
      key: ({ day, hour }) => `${day} ${hour}`,
      color: 'level',
      inset: 1,
      radius: 3,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
  ],
  scales: {
    x: {
      scale: scaleBand<number>().domain(hours),
      axis: { ticks: { values: [0, 6, 12, 18], format: (hour) => `${hour}:00` } },
    },
    y: { scale: scaleBand<string>().domain(Object.keys(week)) },
  },
  color: { domain: steps.map((_, level) => `${level}`), range: shades },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'time', label: 'Time', text: ({ datum }) => `${datum.day} ${datum.hour}:00` },
      { id: 'load', label: 'Load', text: ({ datum }) => `${datum.load}%` },
    ],
  },
});

export function Heatmap8() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="flex-row flex-wrap items-center gap-x-4 gap-y-2 py-2 ps-4 pe-2">
        <FrameTitle className="me-auto">How busy SRV-04 is</FrameTitle>
        <span className="text-muted-foreground text-sm">Quiet: Sunday, 1:00 to 6:00</span>
        <Button size="sm" variant="outline">
          Plan the update
        </Button>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Load of SRV-04 by weekday and hour. It is quiet on Sunday from 1:00 to 6:00"
          definition={definition}
          height={210}
        />
      </FramePanel>
    </Frame>
  );
}
