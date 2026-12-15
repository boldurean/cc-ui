'use client';

import {
  ChevronsUpDownIcon,
  ClipboardListIcon,
  PackageIcon,
  PlusIcon,
  UsersIcon,
  WarehouseIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const sites = {
  Dublin: { orders: 18, parts: 340, people: 9 },
  Cork: { orders: 12, parts: 126, people: 6 },
  Leeds: { orders: 7, parts: 88, people: 4 },
  Bristol: { orders: 4, parts: 52, people: 3 },
};

const pages = [
  { id: 'orders', name: 'Orders', Icon: ClipboardListIcon },
  { id: 'parts', name: 'Parts', Icon: PackageIcon },
  { id: 'people', name: 'People', Icon: UsersIcon },
] as const;

type Site = keyof typeof sites;
type Page = (typeof pages)[number]['id'];

// The label of a button fills the row, so a number can sit at its end.
const rowClassName = 'w-full *:data-[slot=button-label]:w-full';

const SiteSwitcher = ({ site, onPick }: { site: Site; onPick: (site: Site) => void }) => (
  <Menu>
    <MenuTrigger
      render={<Button aria-label={`Site: ${site}`} className={rowClassName} variant="outline" />}
    >
      <WarehouseIcon aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate text-left font-semibold">{site}</span>
      <ChevronsUpDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="start" className="w-60">
      <MenuGroup>
        <MenuGroupLabel className="flex justify-between gap-4">
          Site <span>Orders today</span>
        </MenuGroupLabel>
        <MenuRadioGroup onValueChange={onPick} value={site}>
          {Object.entries(sites).map(([name, { orders }]) => (
            <MenuRadioItem className="pe-2" closeOnClick key={name} value={name}>
              <span className="flex justify-between gap-4">
                {name} <span className="text-muted-foreground tabular-nums">{orders}</span>
              </span>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem>
        <PlusIcon aria-hidden="true" />
        Add site
      </MenuItem>
    </MenuPopup>
  </Menu>
);

const Pages = ({ counts }: { counts: Record<Page, number> }) => {
  const [current, setCurrent] = useState<Page>('orders');

  return (
    <nav aria-label="Pages" className="flex flex-1 flex-col gap-0.5">
      {pages.map(({ id, name, Icon }) => (
        <Button
          aria-current={id === current ? 'page' : undefined}
          className={`${rowClassName} aria-[current=page]:bg-foreground/6`}
          key={id}
          onClick={() => setCurrent(id)}
          variant="ghost"
        >
          <Icon aria-hidden="true" />
          {name}
          <span className="ms-auto font-normal text-muted-foreground tabular-nums">
            {counts[id]}
          </span>
        </Button>
      ))}
    </nav>
  );
};

const Person = () => (
  <p className="flex items-center gap-2 px-1 text-sm">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
    <span className="truncate">Vasilii Boldurean</span>
  </p>
);

export function Menu14() {
  const [site, setSite] = useState<Site>('Dublin');

  return (
    <div className="flex h-76 w-full max-w-82 overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <div className="flex min-w-0 flex-1 flex-col gap-3 border-e bg-muted/72 p-2">
        <SiteSwitcher onPick={setSite} site={site} />
        <Pages counts={sites[site]} />
        <Person />
      </div>
      <div aria-hidden="true" className="flex w-28 shrink-0 flex-col gap-3 py-5 ps-5">
        <span className="h-3 w-16 rounded-full bg-muted" />
        <span className="h-18 rounded-s-xl bg-muted" />
        <span className="h-18 rounded-s-xl bg-muted" />
        <span className="flex-1 rounded-s-xl bg-muted" />
      </div>
    </div>
  );
}
