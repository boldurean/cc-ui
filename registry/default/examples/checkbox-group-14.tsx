'use client';

import { useState } from 'react';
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

const upper = ['A1', 'A2', 'A3', 'A4'];
const lower = ['B1', 'B2', 'B3', 'B4'];
const most = 3;

const noteOf = (count: number) => {
  if (count === most) return 'Untick one to pick another';
  return count === 0 ? 'Pick up to 3' : `You can pick ${most - count} more`;
};

type RackRowProps = { racks: string[]; picked: string[] };

const RackRow = ({ racks, picked }: RackRowProps) => (
  <div className="grid grid-cols-4 gap-2">
    {racks.map((rack) => (
      <Label
        className="h-20 flex-col justify-between rounded-lg border border-input px-1 py-3 transition-colors has-data-checked:border-primary has-data-checked:bg-primary/4 has-data-disabled:border-border has-data-disabled:bg-muted has-data-disabled:text-muted-foreground"
        key={rack}
      >
        <Checkbox
          aria-label={`Rack ${rack}`}
          disabled={picked.length === most && !picked.includes(rack)}
          value={rack}
        />
        {rack}
      </Label>
    ))}
  </div>
);

const Aisle = () => (
  <p className="flex items-center gap-2 text-muted-foreground text-xs leading-4 before:flex-1 before:border-t before:border-dashed after:flex-1 after:border-t after:border-dashed">
    Hall 1, cold aisle
  </p>
);

export function CheckboxGroup14() {
  const [picked, setPicked] = useState(['A2', 'A3', 'B2']);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle id="racks-tonight">Racks to move tonight</FrameTitle>
        <p className="shrink-0 text-muted-foreground text-sm tabular-nums">
          {picked.length} of {most}
        </p>
      </FrameHeader>
      <FramePanel className="p-4">
        <CheckboxGroup
          aria-describedby="racks-note"
          aria-labelledby="racks-tonight"
          className="items-stretch"
          onValueChange={setPicked}
          value={picked}
        >
          <RackRow picked={picked} racks={upper} />
          <Aisle />
          <RackRow picked={picked} racks={lower} />
        </CheckboxGroup>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p
          aria-live="polite"
          className="text-muted-foreground text-sm leading-5 tabular-nums"
          id="racks-note"
        >
          {noteOf(picked.length)}
        </p>
      </FrameFooter>
    </Frame>
  );
}
