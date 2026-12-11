'use client';

import { Fragment } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCreateHandle,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/registry/default/ui/menu';

type MenuName = 'file' | 'edit' | 'view';

type MenuEntry = { label: string; shortcut?: string };

// Each trigger passes the name of its menu. One popup shows the items for it.
const sharedMenu = MenuCreateHandle<MenuName>();

const menus: Record<MenuName, { title: string; groups: MenuEntry[][] }> = {
  edit: {
    groups: [
      [
        { label: 'Undo', shortcut: '⌘Z' },
        { label: 'Redo', shortcut: '⇧⌘Z' },
      ],
      [
        { label: 'Cut', shortcut: '⌘X' },
        { label: 'Copy', shortcut: '⌘C' },
        { label: 'Paste', shortcut: '⌘V' },
      ],
    ],
    title: 'Edit',
  },
  file: {
    groups: [
      [
        { label: 'New order', shortcut: '⌘N' },
        { label: 'Open…', shortcut: '⌘O' },
      ],
      [{ label: 'Export as CSV' }, { label: 'Print…', shortcut: '⌘P' }],
    ],
    title: 'File',
  },
  view: {
    groups: [[{ label: 'Show sidebar' }, { label: 'Show totals' }, { label: 'Zoom in' }]],
    title: 'View',
  },
};

const menuNames: MenuName[] = ['file', 'edit', 'view'];

const MenuItems = ({ name }: { name: MenuName }) =>
  menus[name].groups.map((group, groupNumber) => (
    <Fragment key={group.map(({ label }) => label).join()}>
      {groupNumber > 0 && <MenuSeparator />}
      {group.map(({ label, shortcut }) => (
        <MenuItem key={label}>
          {label}
          {shortcut !== undefined && <MenuShortcut>{shortcut}</MenuShortcut>}
        </MenuItem>
      ))}
    </Fragment>
  ));

export const Menu12 = () => (
  <div className="flex gap-1 rounded-xl border p-1">
    {menuNames.map((name) => (
      <MenuTrigger
        handle={sharedMenu}
        key={name}
        payload={name}
        render={<Button variant="ghost" />}
      >
        {menus[name].title}
      </MenuTrigger>
    ))}

    {/* Not modal, so a press on the next trigger reaches it and the menu moves there at once. */}
    <Menu handle={sharedMenu} modal={false}>
      {({ payload }) => (
        <MenuPopup align="start" className="w-48">
          {payload !== undefined && <MenuItems name={payload} />}
        </MenuPopup>
      )}
    </Menu>
  </div>
);
