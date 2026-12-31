'use client';

import { EllipsisIcon, FileTextIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const FileActions = () => (
  <>
    <ContextMenuItem>Open</ContextMenuItem>
    <ContextMenuItem>Download</ContextMenuItem>
    <ContextMenuItem>Rename…</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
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
        <FileActions />
      </ContextMenuPopup>
    </ContextMenu>

    <Menu>
      <MenuTrigger
        className="absolute end-3 top-1/2 -translate-y-1/2"
        render={<Button aria-label="File actions" size="icon" variant="ghost" />}
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <FileActions />
      </MenuPopup>
    </Menu>
  </div>
);
