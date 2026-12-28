'use client';

import { useSelection } from '@/registry/default/hooks/use-selection';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';

const tickets = [
  { id: 'T-2041', title: 'Screen stays black' },
  { id: 'T-2052', title: 'Disk 7 has an amber light' },
  { id: 'T-2058', title: 'No link on port 12' },
  { id: 'T-2061', title: 'Printer on floor 2 is silent' },
  { id: 'T-2063', title: 'New laptop for Leeds' },
];

const ids = tickets.map(({ id }) => id);

export function UseSelection1() {
  const { allCheckbox, checkbox, clear, picked } = useSelection(ids, { defaultValue: ['T-2052'] });
  const count = picked.length;

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="px-4 py-3">
        <Label>
          <Checkbox {...allCheckbox} />
          All tickets
        </Label>
      </FrameHeader>
      <FramePanel className="p-0">
        {tickets.map(({ id, title }) => (
          <Label
            className="flex select-none border-t px-4 py-2.5 font-normal first:border-t-0"
            key={id}
          >
            <Checkbox {...checkbox(id)} />
            <span className="min-w-0 flex-1 truncate">{title}</span>
            <span className="text-muted-foreground text-xs tabular-nums">{id}</span>
          </Label>
        ))}
      </FramePanel>
      <FrameFooter className="flex items-center gap-2 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="flex-1 text-muted-foreground text-sm">
          {count === 0 ? 'Nothing picked' : `${count} picked`}
        </p>
        <Button className={count === 0 ? 'invisible' : ''} onClick={clear} variant="ghost">
          Clear
        </Button>
        <Button disabled={count === 0} variant="outline">
          Close tickets
        </Button>
      </FrameFooter>
    </Frame>
  );
}
