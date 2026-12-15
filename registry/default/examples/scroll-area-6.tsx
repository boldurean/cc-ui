'use client';

import { CheckIcon } from 'lucide-react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const times = [
  { time: '8:00', free: 0 },
  { time: '9:00', free: 1 },
  { time: '10:00', free: 0 },
  { time: '11:00', free: 2 },
  { time: '12:00', free: 3 },
  { time: '13:00', free: 3 },
  { time: '14:00', free: 1 },
  { time: '15:00', free: 0 },
  { time: '16:00', free: 2 },
  { time: '17:00', free: 3 },
];

const engineers = new Intl.PluralRules('en');
const words = { one: 'engineer free', other: 'engineers free' };

const freeText = (free: number) =>
  free === 0 ? 'Full' : `${free} ${engineers.select(free) === 'one' ? words.one : words.other}`;

const TimeRow = ({ time, free }: (typeof times)[number]) => (
  <RadioPrimitive.Root
    className="group/time flex h-9 cursor-pointer select-none items-center gap-2 rounded-lg px-3 text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-checked:bg-primary/8 data-checked:font-medium data-checked:text-primary data-disabled:pointer-events-none data-disabled:text-muted-foreground"
    disabled={free === 0}
    value={time}
  >
    <span className="tabular-nums">{time}</span>
    <RadioPrimitive.Indicator>
      <CheckIcon aria-hidden="true" className="size-4" />
    </RadioPrimitive.Indicator>
    <span className="ms-auto text-muted-foreground group-data-checked/time:text-primary">
      {freeText(free)}
    </span>
  </RadioPrimitive.Root>
);

export function ScrollArea6() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Time of the visit</FrameTitle>
        <p className="text-muted-foreground text-sm">Wed, 16 December</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ScrollArea className="h-54 rounded-[calc(var(--radius-xl)-1px)]" scrollFade>
          <RadioGroupPrimitive
            aria-label="Time of the visit"
            className="flex flex-col p-1"
            defaultValue="11:00"
          >
            {times.map((slot) => (
              <TimeRow key={slot.time} {...slot} />
            ))}
          </RadioGroupPrimitive>
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
