import { defineChart } from '@tanstack/charts';
import { angleGrid, polar, radialBarRadius, radialGrid } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const opened = [
  1, 0, 0, 2, 0, 1, 4, 14, 26, 31, 28, 22, 19, 24, 27, 21, 16, 9, 5, 3, 2, 1, 0, 1,
].map((times, hour) => ({ hour: `${hour}`, times, atNight: hour < 6 || hour > 20 }));
const sumOf = (hours: typeof opened) => hours.reduce((sum, { times }) => sum + times, 0);

// On a phone the circle is smaller, so the hours around it have room.
const definition = defineChart(
  ({ width }) => ({
    marks: [
      polar({
        radiusRatio: width < 320 ? 0.7 : 0.86,
        scales: {
          angle: { scale: () => scaleBand<string>().padding(0.16) },
          // The axis starts below zero, so the bars leave a hole in the middle.
          radius: { scale: scaleLinear().domain([-9, 32]) },
        },
        guides: [
          radialGrid({ values: [0, 16, 32], stroke: 'var(--border)', strokeOpacity: 1 }),
          angleGrid({
            values: ['0', '3', '6', '9', '12', '15', '18', '21'],
            labels: true,
            format: (hour) => `${hour}:00`,
            stroke: 'transparent',
          }),
        ],
        marks: [
          radialBarRadius(opened, {
            angle: 'hour',
            radius1: 0,
            radius2: 'times',
            fill: ({ atNight }) => (atNight ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
            cornerRadius: 2,
            states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
          }),
        ],
      }),
    ],
    scales: { x: null, y: null },
  }),
  {
    focusRing: false,
    tooltip: {
      use: tooltip,
      items: [
        {
          id: 'hour',
          label: 'From',
          text: ({ datum }) => `${datum.hour}:00`,
        },
        { field: 'times', label: 'Opened' },
      ],
    },
  }
);

export function PieChart16() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Door of Hall 1, yesterday</FrameTitle>
        <Badge variant="warning">
          {sumOf(opened.filter(({ atNight }) => atNight))} times at night
        </Badge>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_14rem] items-center gap-x-6 gap-y-4 p-4">
        <Chart
          ariaLabel="How often the door opened in each hour. Most often at 9:00, and twice at 3:00"
          definition={definition}
          height={300}
          initialWidth={384}
        />
        <div className="flex flex-col items-start gap-4 text-muted-foreground text-sm">
          <p>
            <span className="block font-bold text-2xl text-foreground tabular-nums">
              {sumOf(opened)}
            </span>
            times the door opened
          </p>
          <p>Most often at 9:00. At 3:00 nobody should be there.</p>
          <Button size="sm" variant="outline">
            See who it was
          </Button>
        </div>
      </FramePanel>
    </Frame>
  );
}
