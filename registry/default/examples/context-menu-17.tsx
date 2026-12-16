'use client';

import { EllipsisIcon } from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const serial = 'SN-7731-0048';

type ActionsProps = { onCopy: () => void; onFind: () => void };

// One list for both menus: the items of a context menu are the items of a menu.
const SerialActions = ({ onCopy, onFind }: ActionsProps) => (
  <>
    <ContextMenuItem onClick={onCopy}>
      Copy serial
      <ContextMenuShortcut>⌘C</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem onClick={onFind}>Find its tickets</ContextMenuItem>
    <ContextMenuLinkItem href={`#${serial}`}>Open the device</ContextMenuLinkItem>
  </>
);

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const MoreButton = (props: ActionsProps) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`Actions for ${serial}`}
          className="text-primary"
          size="icon-xs"
          variant="ghost"
        />
      }
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-46">
      <SerialActions {...props} />
    </MenuPopup>
  </Menu>
);

const Serial = (props: ActionsProps) => {
  const press = (event: KeyboardEvent) => {
    if (event.key !== 'c' || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    props.onCopy();
  };

  return (
    <span className="mx-0.5 inline-flex items-center rounded-md bg-primary/8 align-middle font-medium text-primary has-data-popup-open:bg-primary/16">
      <ContextMenu>
        <ContextMenuTrigger className="select-none ps-1.5" render={<span />}>
          <a
            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={`#${serial}`}
            onKeyDown={press}
          >
            {serial}
          </a>
        </ContextMenuTrigger>
        <ContextMenuPopup aria-label={`Actions for ${serial}`} className="w-46">
          <SerialActions {...props} />
        </ContextMenuPopup>
      </ContextMenu>
      <MoreButton {...props} />
    </span>
  );
};

export function ContextMenu17() {
  const [note, setNote] = useState('Right-click the serial number or press ⋯');

  const copy = () => {
    navigator.clipboard.writeText(serial);
    setNote(`${serial} is copied`);
  };
  const find = () => setNote('2 tickets: “Disk is slow” and “Swap a disk”');

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Frame>
        <FramePanel className="flex flex-col gap-2 p-4">
          <div className="flex items-center gap-2">
            <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
              <AvatarFallback className="bg-jade-500/12 text-[.5625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
                TC
              </AvatarFallback>
            </Avatar>
            <p className="font-medium text-sm">Tim Collins</p>
            <p className="ms-auto text-muted-foreground text-xs tabular-nums">9:40</p>
          </div>
          <p className="text-sm leading-6.5">
            New disk in, all lights are green. Serial <Serial onCopy={copy} onFind={find} /> on rack
            B2.
          </p>
        </FramePanel>
      </Frame>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs max-sm:min-h-8">
        {note}
      </p>
    </div>
  );
}
