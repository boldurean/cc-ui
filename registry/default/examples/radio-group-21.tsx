'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const slots = [
  { start: '08:00', end: '10:00', full: false },
  { start: '10:00', end: '12:00', full: true },
  { start: '12:00', end: '14:00', full: false },
  { start: '14:00', end: '16:00', full: false },
  { start: '16:00', end: '18:00', full: true },
];

type Slot = (typeof slots)[number];

const SlotRow = ({ start, end, full }: Slot) => (
  <Label className="min-h-11.5 gap-3 border-t px-4 transition-colors first:border-t-0 has-data-checked:bg-primary/4 has-data-disabled:text-muted-foreground dark:has-data-checked:bg-primary/16">
    <Radio disabled={full} value={start} />
    <span className="flex-1 text-sm leading-5 tabular-nums">
      {start} – {end}
    </span>
    {full && <Badge variant="secondary">Full</Badge>}
  </Label>
);

// In a narrow place the first name is enough, so the date stays on one line.
const Engineer = () => (
  <p className="flex items-center gap-1.5 text-muted-foreground text-sm">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)] @max-2xs:hidden">
      <AvatarFallback className="bg-jade-500/12 text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
        TC
      </AvatarFallback>
    </Avatar>
    <span>
      Tim <span className="@max-2xs:hidden">Collins</span>
    </span>
  </p>
);

export function RadioGroup21() {
  const [picked, setPicked] = useState('14:00');
  const [booked, setBooked] = useState('');
  const isBooked = booked === picked;

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle id="visit-slot">Tuesday 22 December</FrameTitle>
        <Engineer />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <RadioGroup
          aria-labelledby="visit-slot"
          className="gap-0"
          onValueChange={(value) => setPicked(String(value))}
          value={picked}
        >
          {slots.map((slot) => (
            <SlotRow key={slot.start} {...slot} />
          ))}
        </RadioGroup>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm leading-4.5 tabular-nums">
          {isBooked ? `Tim comes at ${booked}` : 'Takes two hours'}
        </p>
        <Button className="tabular-nums" onClick={() => setBooked(picked)}>
          Book {picked}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
