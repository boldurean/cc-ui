'use client';

import { Building2Icon, CheckIcon, CopyIcon, LockIcon } from 'lucide-react';
import { useState } from 'react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
import { Switch } from '@/registry/default/ui/switch';

const link = 'example.com/orders/leeds-open';

const states = {
  late: { name: 'Late', look: 'error' },
  moving: { name: 'On its way', look: 'info' },
  waiting: { name: 'Waits for you', look: 'warning' },
} as const;

type Order = { id: string; supplier: string; state: keyof typeof states };

const orders: Order[] = [
  { id: 'PO-48221', supplier: 'Hartmann', state: 'late' },
  { id: 'PO-48218', supplier: 'Northlink', state: 'moving' },
  { id: 'PO-48213', supplier: 'Hartmann', state: 'moving' },
  { id: 'PO-48203', supplier: 'Northlink', state: 'waiting' },
];

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy' };
const said = { copied: 'Link copied', failed: 'Link not copied', idle: '' };

const CopyLink = () => {
  const { copy, state } = useCopy();
  return (
    <div className="flex gap-2">
      <Input
        aria-label="Link to this list"
        className="min-w-0 flex-1 *:text-ellipsis"
        onFocus={(event) => event.currentTarget.select()}
        readOnly
        value={link}
      />
      <Button
        className="min-w-26 sm:min-w-24"
        onClick={() => copy(`https://${link}`)}
        variant="outline"
      >
        {state === 'copied' ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
        {words[state]}
      </Button>
      <output className="sr-only">{said[state]}</output>
    </div>
  );
};

type ShareProps = { isOpen: boolean; onChange: (isOpen: boolean) => void };

const SharePopover = ({ isOpen, onChange }: ShareProps) => (
  <Popover>
    <PopoverTrigger render={<Button size="sm" variant="outline" />}>Share</PopoverTrigger>
    <PopoverPopup align="end" className="w-94 *:data-[slot=popover-viewport]:pb-0">
      <PopoverTitle className="text-sm leading-5">Share this list</PopoverTitle>
      <PopoverDescription className="mb-3">
        It opens with the filters you see now.
      </PopoverDescription>
      <CopyLink />
      <Label className="mt-3 flex min-h-13 justify-between gap-4 border-t font-normal">
        Anyone in the company can open it
        <Switch checked={isOpen} onCheckedChange={onChange} />
      </Label>
    </PopoverPopup>
  </Popover>
);

export function Popover17() {
  const [isOpen, setIsOpen] = useState(true);
  const Icon = isOpen ? Building2Icon : LockIcon;

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Open orders, Leeds</FrameTitle>
        <SharePopover isOpen={isOpen} onChange={setIsOpen} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {orders.map(({ id, supplier, state }) => (
            <li
              className="flex items-center justify-between gap-3 border-t px-4 py-2.5 first:border-t-0"
              key={id}
            >
              <div className="min-w-0">
                <p className="font-medium text-sm leading-5">{id}</p>
                <p className="text-muted-foreground text-xs leading-4">{supplier}</p>
              </div>
              <Badge variant={states[state].look}>{states[state].name}</Badge>
            </li>
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center gap-2 px-4 py-3 text-muted-foreground text-sm">
        <Icon aria-hidden="true" className="size-4 shrink-0 opacity-80" />
        <p aria-live="polite">{isOpen ? 'Open to the whole company' : 'Only you can open it'}</p>
      </FrameFooter>
    </Frame>
  );
}
