'use client';

import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Slider } from '@/registry/default/ui/slider';

// One date per working day from today, 15 December. Nobody works on 25 and 28 December.
const deliveries = [
  { workingDays: 0, weekday: 'Tuesday', date: 15 },
  { workingDays: 1, weekday: 'Wednesday', date: 16 },
  { workingDays: 2, weekday: 'Thursday', date: 17 },
  { workingDays: 3, weekday: 'Friday', date: 18 },
  { workingDays: 4, weekday: 'Monday', date: 21 },
  { workingDays: 5, weekday: 'Tuesday', date: 22 },
  { workingDays: 6, weekday: 'Wednesday', date: 23 },
  { workingDays: 7, weekday: 'Thursday', date: 24 },
  { workingDays: 8, weekday: 'Tuesday', date: 29 },
  { workingDays: 9, weekday: 'Wednesday', date: 30 },
  { workingDays: 10, weekday: 'Thursday', date: 31 },
];
const lastBeforeHolidays = 7;

const inWorkingDays = (days: number) => {
  if (days === 0) return 'No time at all';
  return `${days} working ${days === 1 ? 'day' : 'days'}`;
};

const Scale = ({ value }: { value: number }) => (
  <div
    aria-hidden="true"
    className="mt-2.5 flex justify-between px-3 text-muted-foreground text-xs leading-4 tabular-nums sm:px-2.5"
  >
    {deliveries.map(({ workingDays }) => (
      <span
        className="flex w-0 flex-col items-center gap-1.5 before:h-1.5 before:w-px before:shrink-0 before:bg-foreground/16 data-current:font-semibold data-current:text-foreground data-current:before:bg-foreground"
        data-current={workingDays === value ? '' : undefined}
        key={workingDays}
      >
        {workingDays}
      </span>
    ))}
  </div>
);

export function Slider28() {
  const [days, setDays] = useState(3);
  const delivery = deliveries.find(({ workingDays }) => workingDays === days);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Hartmann needs</FrameTitle>
        <p className="text-muted-foreground text-sm">{inWorkingDays(days)}</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="px-4 pt-5 pb-4">
          <Slider
            getAriaLabel={() => 'Working days until delivery'}
            largeStep={5}
            max={10}
            onValueChange={(value) => setDays(Number(value))}
            value={days}
          />
          <Scale value={days} />
        </div>
        <div aria-live="polite" className="flex items-center gap-3 border-t p-4">
          <div
            aria-hidden="true"
            className="w-11 shrink-0 overflow-hidden rounded-lg border text-center shadow-xs/5"
          >
            <p className="bg-muted text-xs leading-4.5">Dec</p>
            <p className="font-bold text-xl leading-7 tabular-nums">{delivery?.date}</p>
          </div>
          <div>
            <p className="font-medium text-sm leading-5">
              {delivery?.weekday}, {delivery?.date} December
            </p>
            <p className="text-muted-foreground text-xs leading-4">
              {days > lastBeforeHolidays
                ? 'If you order today, after the holidays'
                : 'If you order today'}
            </p>
          </div>
        </div>
      </FramePanel>
    </Frame>
  );
}
