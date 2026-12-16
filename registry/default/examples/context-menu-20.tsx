'use client';

import { ArrowUpRightIcon, CopyIcon, EllipsisIcon, PinIcon, PinOffIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardPanel } from '@/registry/default/ui/card';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

type Site = { id: string; name: string; isPinned?: boolean };

const firstSites: Site[] = [
  { id: 'bristol', name: 'Bristol' },
  { id: 'cork', name: 'Cork' },
  { id: 'dublin', name: 'Dublin', isPinned: true },
  { id: 'leeds', name: 'Leeds' },
];

type ActionsProps = { site: Site; onCopy: () => void; onPin: () => void };

// One list for both menus: the items of a context menu are the items of a menu.
const SiteActions = ({ site, onCopy, onPin }: ActionsProps) => {
  const Icon = site.isPinned ? PinOffIcon : PinIcon;

  return (
    <>
      <ContextMenuItem onClick={onPin}>
        <Icon aria-hidden="true" />
        {site.isPinned ? 'Unpin' : 'Pin to top'}
      </ContextMenuItem>
      <ContextMenuLinkItem href={`#${site.id}`} target="_blank">
        <ArrowUpRightIcon aria-hidden="true" />
        Open in a new tab
      </ContextMenuLinkItem>
      <ContextMenuItem onClick={onCopy}>
        <CopyIcon aria-hidden="true" />
        Copy address
      </ContextMenuItem>
    </>
  );
};

type SiteRowProps = ActionsProps & { isCurrent: boolean; isMoved: boolean; onOpen: () => void };

// The same actions for people without a right click: touch, keyboard, or a trackpad.
// A moved site is a new row in its list, so it takes the focus back.
const MoreButton = ({ isMoved, ...props }: ActionsProps & { isMoved: boolean }) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`Actions for ${props.site.name}`}
          autoFocus={isMoved}
          className="absolute end-1 top-1/2 -translate-y-1/2 text-muted-foreground"
          size="icon-sm"
          variant="ghost"
        />
      }
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-46">
      <SiteActions {...props} />
    </MenuPopup>
  </Menu>
);

const SiteRow = ({ isCurrent, isMoved, onOpen, ...props }: SiteRowProps) => (
  <li className="relative rounded-lg hover:bg-muted/72 has-aria-[current=page]:bg-muted has-data-popup-open:bg-primary/8">
    <ContextMenu>
      <ContextMenuTrigger className="select-none">
        <a
          aria-current={isCurrent ? 'page' : undefined}
          className="flex h-9 items-center justify-between rounded-lg ps-2 pe-10 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          href={`#${props.site.id}`}
          onClick={onOpen}
        >
          {props.site.name}
          {props.site.isPinned && (
            <PinIcon aria-hidden="true" className="size-4 text-muted-foreground" />
          )}
        </a>
      </ContextMenuTrigger>
      <ContextMenuPopup aria-label={`Actions for ${props.site.name}`} className="w-46">
        <SiteActions {...props} />
      </ContextMenuPopup>
    </ContextMenu>
    <MoreButton isMoved={isMoved} {...props} />
  </li>
);

export function ContextMenu20() {
  const [sites, setSites] = useState(firstSites);
  const [currentId, setCurrentId] = useState('dublin');
  const [movedId, setMovedId] = useState('');
  const [note, setNote] = useState('Right-click a site or press ⋯');

  const groups = [
    { name: 'Pinned', sites: sites.filter(({ isPinned }) => isPinned) },
    { name: 'Other sites', sites: sites.filter(({ isPinned }) => !isPinned) },
  ];
  const pin = ({ id, name, isPinned }: Site) => {
    setSites(sites.map((site) => (site.id === id ? { ...site, isPinned: !isPinned } : site)));
    setMovedId(id);
    setNote(isPinned ? `${name} is no longer pinned` : `${name} is pinned to the top`);
  };
  const copy = ({ id, name }: Site) => {
    navigator.clipboard.writeText(`https://example.com/sites/${id}`);
    setNote(`The address of ${name} is copied`);
  };

  return (
    <div className="flex w-full max-w-60 flex-col gap-3">
      <Card render={<nav aria-label="Sites" />}>
        {/* Room for the line that stands in for an empty list. */}
        <CardPanel className="flex min-h-66 flex-col gap-3 p-2">
          {groups.map((group) => (
            <div key={group.name}>
              <p className="flex h-7 items-center px-2 font-medium text-muted-foreground text-xs">
                {group.name}
              </p>
              <ul aria-label={group.name}>
                {group.sites.map((site) => (
                  <SiteRow
                    isCurrent={site.id === currentId}
                    isMoved={site.id === movedId}
                    key={site.id}
                    onCopy={() => copy(site)}
                    onOpen={() => setCurrentId(site.id)}
                    onPin={() => pin(site)}
                    site={site}
                  />
                ))}
                {group.sites.length === 0 && (
                  <li className="flex h-9 items-center px-2 text-muted-foreground text-sm">
                    No sites here
                  </li>
                )}
              </ul>
            </div>
          ))}
        </CardPanel>
      </Card>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs">
        {note}
      </p>
    </div>
  );
}
