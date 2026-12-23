import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const chartOf = (values: number[], color: string) => {
  const points = values.map((value, index) => ({ index, value }));
  const low = Math.min(...values);
  const high = Math.max(...values);
  const room = (high - low) * 0.2;

  return defineChart({
    marks: [
      areaY(points, { x: 'index', y: 'value', y1: low - room, fill: color, fillOpacity: 0.12 }),
      lineY(points, { x: 'index', y: 'value', stroke: color, strokeWidth: 1.5 }),
      dot(points.slice(-1), { x: 'index', y: 'value', r: 2.5, fill: color }),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleLinear().domain([low - room, high + room]), axis: false },
    },
    margin: 4,
    focus: focusDisabled,
    keyboard: false,
  });
};

// Only the number that goes the wrong way is orange.
const figures = [
  {
    name: 'New tickets',
    now: '236',
    values: [288, 301, 276, 264, 290, 271, 258, 262, 249, 255, 241, 236],
  },
  {
    name: 'First answer',
    now: '22 min',
    values: [41, 38, 39, 33, 35, 30, 31, 27, 26, 24, 25, 22],
  },
  {
    name: 'Uptime',
    now: '99.98%',
    values: [99.2, 99.5, 99.4, 99.7, 99.6, 99.8, 99.7, 99.9, 99.8, 99.9, 99.9, 99.98],
  },
  {
    name: 'Open repairs',
    now: '19',
    values: [9, 8, 11, 10, 12, 11, 14, 13, 15, 17, 16, 19],
    color: 'var(--chart-orange)',
  },
].map(({ values, color = 'var(--chart-petrol)', ...figure }) => ({
  ...figure,
  before: values.at(0),
  definition: chartOf(values, color),
}));

export function Sparkline3() {
  return (
    <Frame className="@container w-full">
      <FrameHeader className="px-4">
        <FrameTitle>Help desk</FrameTitle>
        <FrameDescription>This week, with the last 12 weeks</FrameDescription>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <dl className="grid grid-cols-2 @2xl:grid-cols-4 gap-px bg-border">
          {figures.map(({ name, now, before, definition }) => (
            <div className="grid min-w-0 gap-1 bg-background p-4" key={name}>
              <dt className="text-muted-foreground text-sm">{name}</dt>
              <dd className="grid min-w-0 gap-1 font-semibold text-2xl tabular-nums">
                {now}
                <Chart
                  ariaLabel={`${name} over 12 weeks, from ${before} to ${now}`}
                  className="max-w-36"
                  definition={definition}
                  height={40}
                  initialWidth={144}
                />
              </dd>
            </div>
          ))}
        </dl>
      </FramePanel>
    </Frame>
  );
}
