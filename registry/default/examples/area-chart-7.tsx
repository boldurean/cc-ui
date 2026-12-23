'use client';

import { areaY, colorLegend, colorLegendItems, defineChart, stack } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const hours = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'];
const power = {
  Servers: [41, 40, 52, 61, 64, 55, 43],
  Cooling: [18, 17, 23, 29, 31, 25, 19],
  Network: [9, 9, 11, 12, 12, 11, 9],
};
const load = Object.entries(power).flatMap(([part, values]) =>
  values.map((kilowatts, index) => ({ part, kilowatts, hour: hours.at(index) ?? '' }))
);

const views = {
  power: {
    name: 'Power',
    offset: undefined,
    top: 120,
    format: (value: number) => `${value} kW`,
    note: () => '',
  },
  share: {
    name: 'Share',
    offset: 'normalize',
    top: 1,
    format: (value: number) => `${Math.round(value * 100)}%`,
    note: (kilowatts: number) => ` (${kilowatts} kW)`,
  },
} as const;

type View = keyof typeof views;

const chartOf = (view: View) => {
  const { offset, top, format, note } = views[view];

  return defineChart({
    marks: [
      areaY(load, {
        x: 'hour',
        y: 'kilowatts',
        color: 'part',
        layout: stack({ offset }),
        fillOpacity: 1,
        stroke: 'var(--background)',
        strokeWidth: 1,
      }),
    ],
    scales: {
      x: { scale: () => scalePoint<string>().domain(hours) },
      y: {
        scale: scaleLinear().domain([0, top]),
        grid: true,
        axis: { ticks: { count: 4, format } },
      },
    },
    color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
    focus: 'group-x',
    tooltip: {
      use: tooltip,
      items: [
        {
          channel: 'y',
          text: ({ datum, y1Value, y2Value }) =>
            `${format(Number(y2Value) - Number(y1Value))}${note(datum.kilowatts)}`,
        },
      ],
    },
  });
};

export function AreaChart7() {
  const [view, setView] = useState<View>('power');
  const definition = useMemo(() => chartOf(view), [view]);

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Power in Hall 1, yesterday</FrameTitle>
        <SegmentedControl
          aria-label="What to show"
          render={
            <RadioGroupPrimitive onValueChange={(value) => setView(value as View)} value={view} />
          }
          size="sm"
        >
          {Object.entries(views).map(([id, { name }]) => (
            <SegmentedControlItem key={id} render={<RadioPrimitive.Root value={id} />}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Power for servers, cooling and network in Hall 1, by hour"
          definition={definition}
          height={260}
        />
      </FramePanel>
    </Frame>
  );
}
