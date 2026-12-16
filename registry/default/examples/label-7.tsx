'use client';

import { useId, useRef, useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const periods = {
  day: {
    name: 'Day',
    bars: [
      { at: '00:00', kilowatts: 2.7 },
      { at: '04:00', kilowatts: 2.6 },
      { at: '08:00', kilowatts: 3.6 },
      { at: '12:00', kilowatts: 4 },
      { at: 'Now', kilowatts: 3.6 },
    ],
  },
  week: {
    name: 'Week',
    bars: [
      { at: 'Wed', kilowatts: 3.1 },
      { at: 'Thu', kilowatts: 3.4 },
      { at: 'Fri', kilowatts: 3.3 },
      { at: 'Sat', kilowatts: 2.6 },
      { at: 'Sun', kilowatts: 2.5 },
      { at: 'Mon', kilowatts: 3.5 },
      { at: 'Today', kilowatts: 3.3 },
    ],
  },
  month: {
    name: 'Month',
    bars: [
      { at: '16 Nov', kilowatts: 2.9 },
      { at: '23 Nov', kilowatts: 3 },
      { at: '30 Nov', kilowatts: 3 },
      { at: '7 Dec', kilowatts: 3.1 },
      { at: 'Now', kilowatts: 3.4 },
    ],
  },
};

type Period = keyof typeof periods;
type BarData = (typeof periods)[Period]['bars'][number];

const highest = 4;

const averageOf = (bars: readonly BarData[]) =>
  bars.reduce((sum, { kilowatts }) => sum + kilowatts, 0) / bars.length;

// The last bar is now, so it is the one in color.
const Bar = ({ at, kilowatts }: BarData) => (
  <div className="group flex min-w-0 flex-1 flex-col-reverse items-center gap-1.5">
    <dt className="whitespace-nowrap text-muted-foreground text-xs leading-4 group-last:font-medium group-last:text-foreground @max-sm:text-[.6875rem]">
      {at}
    </dt>
    <dd className="flex h-40 w-full flex-col items-center justify-end gap-1.5 text-xs leading-4 tabular-nums">
      {kilowatts.toFixed(1)}
      <span
        aria-hidden="true"
        className="w-3/5 max-w-12 rounded-md bg-foreground/8 group-last:bg-primary"
        style={{ height: `${(kilowatts / highest) * 85}%` }}
      />
    </dd>
  </div>
);

export function Label7() {
  const labelId = useId();
  const groupRef = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState<Period>('week');
  const { bars } = periods[period];

  // A group is not one control, so htmlFor can't reach it. The words move to the picked button.
  const focusPicked = () =>
    groupRef.current
      ?.querySelector<HTMLElement>('[role="radio"][data-checked]')
      ?.focus({ focusVisible: true });

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Power, rack A1</FrameTitle>
        <p className="text-muted-foreground text-sm">In kilowatts</p>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-5 p-4 @max-sm:px-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2" ref={groupRef}>
            <Label className="select-none" id={labelId} onClick={focusPicked} render={<span />}>
              Show
            </Label>
            <SegmentedControl
              aria-labelledby={labelId}
              render={
                <RadioGroupPrimitive
                  onValueChange={(value) => setPeriod(value as Period)}
                  value={period}
                />
              }
            >
              {Object.entries(periods).map(([id, { name }]) => (
                <SegmentedControlItem key={id} render={<RadioPrimitive.Root value={id} />}>
                  {name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
            {averageOf(bars).toFixed(1)} on average
          </p>
        </div>
        <dl className="flex">
          {bars.map((bar) => (
            <Bar key={bar.at} {...bar} />
          ))}
        </dl>
      </FramePanel>
    </Frame>
  );
}
