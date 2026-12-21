'use client';

import {
  CalendarIcon,
  FileTextIcon,
  type LucideIcon,
  MapIcon,
  PackageIcon,
  WarehouseIcon,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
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

const lastOpened = 'Last opened';

const toGroups = (opened: Page[]): Group[] =>
  [
    { name: lastOpened, items: opened },
    { name: 'All pages', items: pages.filter((page) => !isIn(opened, page)) },
  ].filter(({ items }) => items.length > 0);

type PageRowProps = { page: Page; onOpen: (page: Page) => void };

const PageRow = ({ page, onOpen }: PageRowProps) => (
  <CommandItem onClick={() => onOpen(page)} value={page}>
    <page.icon aria-hidden="true" />
    <span className="min-w-0 flex-1 truncate">{page.label}</span>
    <span className="text-muted-foreground text-xs">{page.opened}</span>
  </CommandItem>
);

const ClearButton = ({ onClear }: { onClear: () => void }) => (
  <Button
    aria-label="Clear the last opened pages"
    className="text-muted-foreground focus-visible:ring-inset"
    onClick={onClear}
    size="xs"
    variant="ghost"
  >
    Clear
  </Button>
);

export function Command3() {
  const field = useRef<HTMLInputElement>(null);
  const [opened, setOpened] = useState(firstOpened);
  const [query, setQuery] = useState('');
  const handleOpen = (page: Page) => {
    setOpened(openPage(opened, page));
    setQuery('');
  };
  // The button goes away with its group, so the focus moves to the field.
  const handleClear = () => {
    setOpened([]);
    field.current?.focus();
  };

  return (
    <div className="flex min-h-94 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-89">
      <Command items={toGroups(opened)} onValueChange={setQuery} value={query}>
        <CommandInput
          aria-label="Find a page"
          autoFocus={false}
          placeholder="Find a page"
          ref={field}
        />
        <CommandPanel>
          <CommandEmpty>No page with that name</CommandEmpty>
          <CommandList>
            {({ name, items }: Group) => (
              <CommandGroup items={items} key={name}>
                <div className="flex h-7 items-center justify-between pe-1">
                  <CommandGroupLabel>{name}</CommandGroupLabel>
                  {name === lastOpened && <ClearButton onClear={handleClear} />}
                </div>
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
