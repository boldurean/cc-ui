'use client';

import { EllipsisIcon, FileTextIcon } from 'lucide-react';
import type { ComponentType, ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

type ItemProps = { children: ReactNode; variant?: 'default' | 'destructive' };

// One list of actions, drawn with the items of whichever menu shows it.
const FileActions = ({
  Item,
  Separator,
}: {
  Item: ComponentType<ItemProps>;
  Separator: ComponentType;
}) => (
  <>
    <Item>Open</Item>
    <Item>Download</Item>
    <Item>Rename…</Item>
    <Separator />
    <Item variant="destructive">Delete</Item>
  </>
);

export const ContextMenu9 = () => (
  <div className="group relative w-72 max-w-full">
    <ContextMenu>
      <ContextMenuTrigger className="flex items-center gap-3 rounded-2xl border p-4 pe-14">
        <FileTextIcon aria-hidden="true" className="size-8 shrink-0 text-muted-foreground" />
        <div className="min-w-0">
          <p className="truncate font-medium text-sm">Delivery note 4821.pdf</p>
          <p className="text-muted-foreground text-xs">PDF, 240 KB</p>
        </div>
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <FileActions Item={ContextMenuItem} Separator={ContextMenuSeparator} />
      </ContextMenuPopup>
    </ContextMenu>

    {/* The same actions for people without a right click: touch, keyboard, or a trackpad. */}
    <Menu>
      <MenuTrigger
        className="absolute end-3 top-1/2 -translate-y-1/2"
        render={<Button aria-label="File actions" size="icon" variant="ghost" />}
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <FileActions Item={MenuItem} Separator={MenuSeparator} />
      </MenuPopup>
    </Menu>
  </div>
);
