'use client';

import { ArrowRightIcon, CopyIcon, EllipsisIcon, ServerIcon, Trash2Icon } from 'lucide-react';
import { useState } from 'react';
import { writeToClipboard } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Separator } from '@/registry/default/ui/separator';

const rack = { number: 'D1', place: 'Leeds, Hall 1' };

const notes = {
  here: rack.place,
  copied: 'Number copied',
  failed: 'Number not copied',
  deleted: 'Deleted',
  back: rack.place,
};

type State = keyof typeof notes;

type RackMenuProps = { isBack: boolean; onCopy: () => void; onDelete: () => void };

const RackMenu = ({ isBack, onCopy, onDelete }: RackMenuProps) => (
  <Menu>
    <MenuTrigger
      autoFocus={isBack}
      render={<Button aria-label="Actions for rack D1" size="icon-sm" variant="ghost" />}
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-54">
      <MenuItem>
        <ServerIcon aria-hidden="true" />
        Open
      </MenuItem>
      <MenuItem onClick={onCopy}>
        <CopyIcon aria-hidden="true" />
        Copy the number
      </MenuItem>
      <MenuItem>
        <ArrowRightIcon aria-hidden="true" />
        Move to another room…
      </MenuItem>
      <Separator className="mx-2 my-1 data-[orientation=horizontal]:w-auto" />
      <MenuItem onClick={onDelete} variant="destructive">
        <Trash2Icon aria-hidden="true" />
        Delete rack
      </MenuItem>
    </MenuPopup>
  </Menu>
);

export function Separator6() {
  const [state, setState] = useState<State>('here');

  const copy = async () => {
    const worked = await writeToClipboard(rack.number);
    setState(worked ? 'copied' : 'failed');
  };

  return (
    <div className="flex h-16 w-full max-w-82 items-center justify-between gap-4 rounded-2xl border bg-background ps-4 pe-3 shadow-xs/5">
      <div className="min-w-0">
        <p className="font-medium text-sm leading-5">Rack {rack.number}</p>
        <p aria-live="polite" className="truncate text-muted-foreground text-xs leading-4">
          {notes[state]}
        </p>
      </div>
      {state === 'deleted' ? (
        <Button
          aria-label="Undo, bring rack D1 back"
          autoFocus
          onClick={() => setState('back')}
          size="sm"
          variant="outline"
        >
          Undo
        </Button>
      ) : (
        <RackMenu isBack={state === 'back'} onCopy={copy} onDelete={() => setState('deleted')} />
      )}
    </div>
  );
}
