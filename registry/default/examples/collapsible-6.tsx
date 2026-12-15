'use client';

import {
  CalendarIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  FileTextIcon,
  LayoutGridIcon,
  PackageIcon,
  TruckIcon,
  WarehouseIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const pages = [
  { name: 'Overview', Icon: LayoutGridIcon, count: null },
  { name: 'Orders', Icon: FileTextIcon, count: 11 },
];

const groups = [
  {
    name: 'Equipment',
    Icon: PackageIcon,
    pages: ['Servers', 'Laptops', 'Network', 'Cables and small parts', 'In repair'],
  },
  { name: 'Rooms', Icon: WarehouseIcon, pages: ['Hall 1', 'Hall 2', 'Meeting rooms'] },
  { name: 'Visits', Icon: CalendarIcon, pages: ['Today', 'This week', 'Past visits'] },
  { name: 'Suppliers', Icon: TruckIcon, pages: ['Hartmann', 'Northlink'] },
];

const row =
  'flex min-h-8.5 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-start text-sm outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11 aria-[current=page]:bg-primary/8 aria-[current=page]:font-medium aria-[current=page]:text-primary';

type PickProps = { page: string; onPick: (page: string) => void };

const SiteSwitcher = () => {
  const [site, setSite] = useState('Dublin');

  return (
    <Menu>
      <MenuTrigger className="flex h-12 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-start font-medium text-sm outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring">
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-md border bg-background"
        >
          {site.at(0)}
        </span>
        <span className="flex-1">
          <span className="sr-only">Site: </span>
          {site}
        </span>
        <ChevronsUpDownIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      </MenuTrigger>
      <MenuPopup align="start">
        <MenuRadioGroup onValueChange={setSite} value={site}>
          <MenuRadioItem value="Dublin">Dublin</MenuRadioItem>
          <MenuRadioItem value="Cork">Cork</MenuRadioItem>
        </MenuRadioGroup>
      </MenuPopup>
    </Menu>
  );
};

const PageButton = ({ name, page, onPick }: PickProps & { name: string }) => (
  <button
    aria-current={name === page ? 'page' : undefined}
    className={`${row} text-muted-foreground`}
    onClick={() => onPick(name)}
    type="button"
  >
    {name}
  </button>
);

const PageGroup = ({ group, page, onPick }: PickProps & { group: (typeof groups)[number] }) => (
  <Collapsible defaultOpen={group.pages.includes(page)}>
    <CollapsibleTrigger className={`group ${row} font-medium`}>
      <group.Icon aria-hidden="true" className="size-4 text-muted-foreground" />
      <span className="flex-1">{group.name}</span>
      <ChevronRightIcon
        aria-hidden="true"
        className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none"
      />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <ul className="ms-4 border-s ps-2 pe-0.5">
        {group.pages.map((name) => (
          <li key={name}>
            <PageButton name={name} onPick={onPick} page={page} />
          </li>
        ))}
      </ul>
    </CollapsiblePanel>
  </Collapsible>
);

export function Collapsible6() {
  const [page, setPage] = useState('Laptops');

  return (
    <div className="flex min-h-130 w-full max-w-82 flex-col gap-2 rounded-2xl bg-muted/72 p-2">
      <SiteSwitcher />
      <nav aria-label="Main" className="flex flex-1 flex-col">
        {pages.map(({ name, Icon, count }) => (
          <button
            aria-current={name === page ? 'page' : undefined}
            className={`${row} font-medium`}
            key={name}
            onClick={() => setPage(name)}
            type="button"
          >
            <Icon aria-hidden="true" className="size-4 opacity-72" />
            <span className="flex-1">{name}</span>
            {count === null ? null : (
              <span className="font-normal text-muted-foreground tabular-nums">{count}</span>
            )}
          </button>
        ))}
        {groups.map((group) => (
          <PageGroup group={group} key={group.name} onPick={setPage} page={page} />
        ))}
      </nav>
      <div className="flex items-center gap-2.5 p-2">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className="bg-cobalt-500/12 font-semibold text-[.6875rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
            VB
          </AvatarFallback>
        </Avatar>
        <p className="font-medium text-sm">Vasilii Boldurean</p>
      </div>
    </div>
  );
}
