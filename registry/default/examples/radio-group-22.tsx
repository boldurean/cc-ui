'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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

const versions = {
  yours: {
    name: 'Your version',
    by: 'Vasilii Boldurean, 09:12',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    changed: 'No restart since 09:05. The old power supply goes back to Northlink today.',
    action: 'Keep your version',
  },
  newer: {
    name: 'Newer version',
    by: 'Michael Lever, 09:14',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    changed: 'One more restart at 09:10, so the power is not the cause. We swap the switch.',
    action: 'Keep the newer one',
  },
};

type Version = keyof typeof versions;

const sameInBoth = 'The switch in rack A8 now runs on the second power supply.';

// What both versions say is gray. What differs is dark, so people compare only that.
const VersionTile = ({ id }: { id: Version }) => {
  const { name, by, initials, color, changed } = versions[id];

  return (
    <Label className="flex flex-col items-stretch gap-5 rounded-lg border border-input p-4 font-normal has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary @max-sm:gap-3 @max-sm:p-3">
      <span className="flex items-center gap-2.5">
        <Avatar aria-hidden="true">
          <AvatarFallback className={color}>{initials}</AvatarFallback>
        </Avatar>
        <span className="flex-1">
          <span className="block font-medium text-sm leading-5">{name}</span>
          <span className="block text-muted-foreground text-xs leading-4 tabular-nums">{by}</span>
        </span>
        <Radio value={id} />
      </span>
      <span className="flex flex-col gap-3 text-sm leading-5">
        <span className="text-muted-foreground">{sameInBoth}</span>
        <span className="font-medium tabular-nums">{changed}</span>
      </span>
    </Label>
  );
};

export function RadioGroup22() {
  const [version, setVersion] = useState<Version>('newer');

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle id="two-versions">Two people changed this note</FrameTitle>
        <p className="text-muted-foreground text-sm @max-xs:hidden">INC-2231</p>
      </FrameHeader>
      <FramePanel className="p-4 @max-sm:p-3">
        <RadioGroup
          aria-labelledby="two-versions"
          className="grid grid-cols-2 gap-4 @max-lg:grid-cols-1 @max-sm:gap-3"
          onValueChange={(value) => setVersion(value as Version)}
          value={version}
        >
          <VersionTile id="yours" />
          <VersionTile id="newer" />
        </RadioGroup>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-sm:flex-col @max-sm:items-stretch @max-sm:ps-1">
        <p className="text-muted-foreground text-sm @max-sm:px-3">
          The other one stays in the history
        </p>
        <Button>{versions[version].action}</Button>
      </FrameFooter>
    </Frame>
  );
}
