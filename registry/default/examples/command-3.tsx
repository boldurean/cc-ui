'use client';

import {
  CalendarIcon,
  FileTextIcon,
  type LucideIcon,
  MapIcon,
  PackageIcon,
  WarehouseIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';

type Page = { label: string; icon: LucideIcon; opened?: string };
type Group = { name: string; items: Page[] };

const pages: Page[] = [
  { label: 'Calendar', icon: CalendarIcon },
  { label: 'Equipment', icon: PackageIcon },
  { label: 'Orders', icon: FileTextIcon },
  { label: 'Route map', icon: MapIcon },
  { label: 'Sites', icon: WarehouseIcon },
];

const firstOpened: Page[] = [
  { label: 'Orders', icon: FileTextIcon, opened: 'Just now' },
  { label: 'Route map', icon: MapIcon, opened: 'Today, 9:15' },
];

const isIn = (list: Page[], { label }: Page) => list.some((page) => page.label === label);

const makeOlder = (page: Page): Page =>
  page.opened === 'Just now' ? { ...page, opened: 'A moment ago' } : page;

// Only the last two stay on top, so the list keeps its length.
const openPage = (opened: Page[], page: Page): Page[] =>
  [
    { ...page, opened: 'Just now' },
    ...opened.filter(({ label }) => label !== page.label).map(makeOlder),
  ].slice(0, 2);

const toGroups = (opened: Page[]): Group[] => [
  { name: 'Last opened', items: opened },
  { name: 'All pages', items: pages.filter((page) => !isIn(opened, page)) },
];

type PageRowProps = { page: Page; onOpen: (page: Page) => void };

const PageRow = ({ page, onOpen }: PageRowProps) => (
  <CommandItem onClick={() => onOpen(page)} value={page}>
    <page.icon aria-hidden="true" />
    <span className="min-w-0 flex-1 truncate">{page.label}</span>
    <span className="text-muted-foreground text-xs">{page.opened}</span>
  </CommandItem>
);

export function Command3() {
  const [opened, setOpened] = useState(firstOpened);
  const [query, setQuery] = useState('');
  const handleOpen = (page: Page) => {
    setOpened(openPage(opened, page));
    setQuery('');
  };

  return (
    <div className="flex min-h-94 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-89">
      <Command items={toGroups(opened)} onValueChange={setQuery} value={query}>
        <CommandInput aria-label="Find a page" autoFocus={false} placeholder="Go to a page" />
        <CommandPanel>
          <CommandEmpty>No page with that name</CommandEmpty>
          <CommandList>
            {({ name, items }: Group) => (
              <CommandGroup items={items} key={name}>
                <CommandGroupLabel>{name}</CommandGroupLabel>
                <CommandCollection>
                  {(page: Page) => <PageRow key={page.label} onOpen={handleOpen} page={page} />}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
    </div>
  );
}
