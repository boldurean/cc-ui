'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const tickets = {
  Dublin: [212, 188, 246, 291, 274, 318],
  Leeds: [164, 171, 158, 183, 196, 181],
  Bristol: [121, 98, 134, 118, 142, 127],
  Cork: [74, 81, 69, 92, 88, 103],
};
const sites = Object.keys(tickets);
const points = Object.entries(tickets).flatMap(([site, counts]) =>
  counts.map((count, index) => ({ site, count, month: months.at(index) ?? '' }))
);

const chartOf = (picked: string) => {
  const others = points.filter(({ site }) => site !== picked);
  const strong = points.filter(({ site }) => site === picked);

  return defineChart({
    marks: [
      lineY(others, {
        x: 'month',
        y: 'count',
        z: 'site',
        stroke: 'var(--chart-gray)',
        strokeOpacity: 0.5,
        strokeWidth: 1.5,
      }),
      lineY(strong, {
        x: 'month',
        y: 'count',
        z: 'site',
        stroke: 'var(--chart-petrol)',
        strokeWidth: 2.5,
      }),
    ],
    scales: {
      x: { scale: () => scalePoint<string>().domain(months) },
      y: { scale: scaleLinear().domain([0, 350]), grid: true, axis: { ticks: { count: 4 } } },
    },
    focus: 'group-x',
    tooltip,
  });
};

export function LineChart9() {
  const [picked, setPicked] = useState('Dublin');
  const definition = useMemo(() => chartOf(picked), [picked]);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="flex-row flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2">
        <FrameTitle>New tickets by site</FrameTitle>
        <SegmentedControl
          aria-label="Site to bring to the front"
          render={
            <RadioGroupPrimitive onValueChange={(value) => setPicked(`${value}`)} value={picked} />
          }
          size="sm"
        >
          {sites.map((site) => (
            <SegmentedControlItem
              className="@max-2xs:px-1"
              key={site}
              render={<RadioPrimitive.Root value={site} />}
            >
              {site}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel={`New tickets by month at four sites, with ${picked} in front`}
          definition={definition}
          height={240}
        />
      </FramePanel>
    </Frame>
  );
}
