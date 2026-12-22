import { defineChart, dot, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const limit = 27;
const isHot = (degrees: number) => degrees > limit;

// All eight have one scale, so a flat line means the same in every one of them.
const chartOf = (degrees: number[]) => {
  const points = degrees.map((heat, hour) => ({ heat, hour }));
  const color = isHot(degrees.at(-1) ?? 0) ? 'var(--chart-orange)' : 'var(--chart-petrol)';

  return defineChart({
    marks: [
      lineY(points, { x: 'hour', y: 'heat', stroke: color, strokeWidth: 1.75 }),
      dot(points.slice(-1), { x: 'hour', y: 'heat', r: 2.5, fill: color }),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleLinear().domain([16, 34]), axis: false },
    },
    margin: 4,
    focus: focusDisabled,
    keyboard: false,
  });
};

const racks = [
  { name: 'RK-01', degrees: [22, 22.4, 22, 21.7, 22.1, 21.6, 21.9, 22.3, 23, 22.8, 22.3, 22] },
  {
    name: 'RK-02',
    degrees: [22.4, 23.2, 22.9, 23.4, 22.8, 23.1, 22.7, 23.3, 23.5, 22.6, 22.9, 23],
  },
  { name: 'RK-03', degrees: [21.2, 21.6, 21.1, 21.5, 20.8, 21.4, 21.7, 21, 20.7, 21.3, 20.9, 21] },
  {
    name: 'RK-04',
    degrees: [23.6, 23.9, 24.3, 23.8, 24.4, 23.7, 23.5, 24.1, 23.6, 24.4, 23.8, 24],
  },
  { name: 'RK-05', degrees: [21.6, 22, 21.8, 22.7, 22.2, 21.9, 22.5, 22.1, 21.7, 22.3, 22.1, 22] },
  { name: 'RK-06', degrees: [21.3, 21, 21.2, 20.8, 21.1, 20.9, 21.8, 20.7, 20.9, 20.8, 21.4, 21] },
  { name: 'RK-07', degrees: [22.5, 22.8, 22.4, 23.3, 23, 23.2, 22.9, 23.1, 22.8, 23.2, 22.7, 23] },
  { name: 'RK-08', degrees: [22, 22.3, 22.9, 23.4, 24.6, 25.1, 26.2, 26.8, 28.1, 29, 30.2, 30] },
].map(({ name, degrees }) => ({
  name,
  before: degrees.at(0) ?? 0,
  now: degrees.at(-1) ?? 0,
  hours: degrees.length,
  definition: chartOf(degrees),
}));
const hot = racks.find(({ now }) => isHot(now));

export function Sparkline9() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Temperature of the racks</FrameTitle>
      </FrameHeader>
      <FramePanel className="p-4">
        <ul className="grid grid-cols-2 @xl:grid-cols-4 gap-x-6 gap-y-5 text-sm">
          {racks.map(({ name, before, now, definition }) => (
            <li className="grid min-w-0 gap-1.5" key={name}>
              <span className="flex justify-between gap-2">
                <span className="text-muted-foreground">{name}</span>
                <span
                  className={
                    isHot(now)
                      ? 'font-medium text-warning-foreground tabular-nums'
                      : 'font-medium tabular-nums'
                  }
                >
                  {now}°
                </span>
              </span>
              <Chart
                ariaLabel={`${name}, from ${before}° to ${now}°`}
                definition={definition}
                height={40}
                initialWidth={138}
              />
            </li>
          ))}
        </ul>
      </FramePanel>
      {hot && (
        <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
          {hot.name} got {hot.now - hot.before}° warmer in {hot.hours} hours
        </FrameFooter>
      )}
    </Frame>
  );
}
