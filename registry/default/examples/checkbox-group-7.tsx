'use client';

import { ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';

const areas = [
  {
    name: 'Orders',
    open: true,
    rights: ['See orders', 'Write orders', 'Approve orders'],
  },
  {
    name: 'Devices',
    open: true,
    rights: ['See devices', 'Hand out devices'],
  },
  {
    name: 'Licenses',
    open: false,
    rights: ['See licenses', 'Give out licenses'],
  },
];

const total = areas.flatMap(({ rights }) => rights).length;

type AreaProps = {
  area: (typeof areas)[number];
  given: string[];
  onGive: (given: string[]) => void;
};

const Area = ({ area: { name, open, rights }, given, onGive }: AreaProps) => (
  <CheckboxGroup
    allValues={rights}
    aria-label={name}
    className="items-stretch border-t py-1 ps-2 pe-4 first:border-t-0"
    onValueChange={onGive}
    value={given}
  >
    <Collapsible defaultOpen={open}>
      <div className="flex h-10 items-center gap-1">
        <CollapsibleTrigger
          className="data-panel-open:[&_svg]:rotate-90"
          render={<Button aria-label={`Rights for ${name}`} size="icon-xs" variant="ghost" />}
        >
          <ChevronRightIcon aria-hidden="true" className="transition-transform" />
        </CollapsibleTrigger>
        <Label className="h-full flex-1 gap-2.5">
          <Checkbox parent />
          {name}
        </Label>
        <p className="text-muted-foreground text-xs tabular-nums">
          {given.length} of {rights.length}
        </p>
      </div>
      {/* Closed rights stay in the page, so the parent box can still name what it controls. */}
      <CollapsiblePanel keepMounted>
        <div className="flex flex-col ps-13.5 pb-1">
          {rights.map((right) => (
            <Label className="h-7.5 gap-2.5 font-normal" key={right}>
              <Checkbox value={right} />
              {right}
            </Label>
          ))}
        </div>
      </CollapsiblePanel>
    </Collapsible>
  </CheckboxGroup>
);

export function CheckboxGroup7() {
  const [given, setGiven] = useState([
    'See orders',
    'Write orders',
    'See devices',
    'Hand out devices',
  ]);
  const [saved, setSaved] = useState(false);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>What Michael can do</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {given.length} of {total}
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        {areas.map((area) => (
          <Area
            area={area}
            given={given.filter((right) => area.rights.includes(right))}
            key={area.name}
            onGive={(next) => {
              setGiven([...given.filter((right) => !area.rights.includes(right)), ...next]);
              setSaved(false);
            }}
          />
        ))}
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {saved ? 'Saved' : 'Not saved yet'}
        </p>
        <Button onClick={() => setSaved(true)} variant="outline">
          Save
        </Button>
      </FrameFooter>
    </Frame>
  );
}
