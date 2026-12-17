'use client';

import { ClockIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/default/ui/popover';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const shortest = 1;
const longest = 24;
const marks = [1, 4, 8, 24];

// The ticket came in at 9:30, so every answer ends on the half hour.
const openedAt = 9;
const timeAfter = (hours: number) => {
  const hour = openedAt + hours;
  const clock = `${hour % 24}:30`;
  return hour < 24 ? `at ${clock}` : `tomorrow at ${clock}`;
};

const inHours = (hours: number) => `${hours} ${hours === 1 ? 'hour' : 'hours'}`;

const Marks = ({ hours }: { hours: number }) => (
  <div
    aria-hidden="true"
    className="relative mx-3 mt-2 h-6.5 text-muted-foreground text-xs leading-4 tabular-nums sm:mx-2.5"
  >
    {marks.map((mark) => (
      <span
        className="absolute inset-y-0 flex -translate-x-1/2 flex-col items-center justify-between before:h-1.5 before:w-px before:bg-foreground/16 data-current:font-semibold data-current:text-foreground data-current:before:bg-foreground"
        data-current={mark === hours ? '' : undefined}
        key={mark}
        style={{ left: `${((mark - shortest) / (longest - shortest)) * 100}%` }}
      >
        {mark}
      </span>
    ))}
  </div>
);

const Ticket = () => (
  <FramePanel className="flex items-center gap-3 p-4">
    <Avatar aria-hidden="true">
      <AvatarFallback className="bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300">
        AQ
      </AvatarFallback>
    </Avatar>
    <div>
      <p className="font-medium text-sm leading-5">No network on floor 2</p>
      <p className="text-muted-foreground text-xs leading-4">
        Open since 9:30<span className="sr-only">, with Anthony Quane</span>
      </p>
    </div>
  </FramePanel>
);

const NextPerson = ({ hours }: { hours: number }) => (
  <div className="mt-4 flex items-center gap-2.5 border-t pt-4">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-iris-500/12 text-[.625rem] text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
        ML
      </AvatarFallback>
    </Avatar>
    <div>
      <p
        aria-live="polite"
        className="whitespace-nowrap font-medium text-sm leading-5 tabular-nums"
      >
        Michael Lever {timeAfter(hours)}
      </p>
      <p className="text-muted-foreground text-xs leading-4">Only if it is still open</p>
    </div>
  </div>
);

type TimeProps = { hours: number; onChange: (hours: number) => void };

const TimeToWait = ({ hours, onChange }: TimeProps) => (
  <>
    <Slider
      className="**:data-[slot=slider-control]:min-w-0!"
      format={{ style: 'unit', unit: 'hour', unitDisplay: 'long' }}
      getAriaLabel={() => 'Time to wait'}
      largeStep={4}
      locale="en"
      max={longest}
      min={shortest}
      onValueChange={(value) => onChange(Number(value))}
      value={hours}
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <PopoverTitle className="font-medium text-sm leading-5">Time to wait</PopoverTitle>
        <SliderValue className="font-medium tabular-nums leading-5" />
      </div>
    </Slider>
    <Marks hours={hours} />
    <NextPerson hours={hours} />
  </>
);

export function Slider36() {
  const [hours, setHours] = useState(8);

  return (
    <Frame className="w-full max-w-82">
      <Ticket />
      <FrameFooter className="p-1 pt-2">
        <Popover>
          <PopoverTrigger render={<Button className="w-full" variant="outline" />}>
            <ClockIcon aria-hidden="true" />
            {/* Room for “24 hours”, so the words stay in place while people drag. */}
            <span>
              Pass to Michael after{' '}
              <span className="inline-block min-w-17 text-start tabular-nums sm:min-w-15">
                {inHours(hours)}
              </span>
            </span>
          </PopoverTrigger>
          <PopoverPopup align="start" className="w-(--anchor-width) min-w-72">
            <TimeToWait hours={hours} onChange={setHours} />
          </PopoverPopup>
        </Popover>
      </FrameFooter>
    </Frame>
  );
}
