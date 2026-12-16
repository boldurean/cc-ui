'use client';

import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';

const steps = [
  { id: 'wipe', name: 'Wipe the disk', note: 'Takes about 40 minutes' },
  { id: 'return', name: 'Print a return label', note: 'Michael Lever picks it up' },
  { id: 'order', name: 'Order a new one', note: 'Laptop, 14 inch · €1,140' },
];

const countWords = (count: number) =>
  `${count === 0 ? 'No' : count} ${count === 1 ? 'step' : 'steps'} after the scan`;

// The whole row is the label. The box takes its name from the first line only, the second line is
// read after it.
const StepRow = ({ id, name, note }: (typeof steps)[number]) => {
  const rowId = useId();
  return (
    <Label className="flex justify-between gap-4 border-t px-4 py-3 transition-colors first:border-t-0 hover:bg-muted/72">
      <span className="flex min-w-0 flex-col">
        <span className="text-sm leading-5" id={`${rowId}-name`}>
          {name}
        </span>
        <span className="font-normal text-muted-foreground text-xs leading-4" id={`${rowId}-note`}>
          {note}
        </span>
      </span>
      <Checkbox aria-describedby={`${rowId}-note`} aria-labelledby={`${rowId}-name`} value={id} />
    </Label>
  );
};

export function Label4() {
  const titleId = useId();
  const [picked, setPicked] = useState(['return']);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle id={titleId}>Take back a laptop</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">SN-0481-7712</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <CheckboxGroup
          aria-labelledby={titleId}
          className="items-stretch gap-0"
          onValueChange={setPicked}
          value={picked}
        >
          {steps.map((step) => (
            <StepRow key={step.id} {...step} />
          ))}
        </CheckboxGroup>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {countWords(picked.length)}
        </p>
        <Button>Scan it</Button>
      </FrameFooter>
    </Frame>
  );
}
