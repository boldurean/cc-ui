'use client';

import {
  FileTextIcon,
  type LucideIcon,
  PackageIcon,
  SearchIcon,
  ServerIcon,
  ShieldCheckIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
} from 'lucide-react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Kbd } from '@/registry/default/ui/kbd';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';

type PageRow = { name: string; Icon: LucideIcon };
type Group = { label: string; pages: PageRow[] };

const groups: Group[] = [
  {
    label: 'Equipment',
    pages: [
      { name: 'Orders', Icon: FileTextIcon },
      { name: 'Stock', Icon: PackageIcon },
      { name: 'Racks', Icon: ServerIcon },
      { name: 'Deliveries', Icon: TruckIcon },
    ],
  },
  {
    label: 'Service',
    pages: [
      { name: 'Contracts', Icon: ShieldCheckIcon },
      { name: 'Tickets', Icon: TicketIcon },
      { name: 'People', Icon: UsersIcon },
    ],
  },
];

const lines = ['w-full', 'w-9/10', 'w-49/50', 'w-14/25'];

// A state of its own in place of SidebarProvider: no cookie and no ⌘B inside a page that has both.
const ownState: SidebarContextProps = {
  state: 'expanded',
  open: true,
  setOpen: () => undefined,
  openMobile: false,
  setOpenMobile: () => undefined,
  isMobile: false,
  toggleSidebar: () => undefined,
};

const findPages = (query: string) =>
  groups
    .map(({ label, pages }) => ({
      label,
      pages: pages.filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase())),
    }))
    .filter(({ pages }) => pages.length > 0);

const isSearchKey = ({ key, metaKey, ctrlKey }: KeyboardEvent) =>
  key.toLowerCase() === 'k' && (metaKey || ctrlKey);

type SearchProps = {
  query: string;
  onQuery: (query: string) => void;
  onEnter: () => void;
  ref: React.Ref<HTMLInputElement>;
};

const Search = ({ query, onQuery, onEnter, ref }: SearchProps) => (
  <InputGroup>
    <InputGroupAddon>
      <SearchIcon aria-hidden="true" />
    </InputGroupAddon>
    <InputGroupInput
      aria-label="Search the menu"
      onChange={(event) => onQuery(event.target.value)}
      onKeyDown={(event) => event.key === 'Enter' && onEnter()}
      placeholder="Search the menu"
      ref={ref}
      type="search"
      value={query}
    />
    <InputGroupAddon align="inline-end">
      <Kbd>⌘K</Kbd>
    </InputGroupAddon>
  </InputGroup>
);

type GroupsProps = { found: Group[]; current: string; onPick: (name: string) => void };

const Groups = ({ found, current, onPick }: GroupsProps) =>
  found.map(({ label, pages }) => (
    <SidebarGroup className="py-0" key={label}>
      <SidebarGroupLabel className="font-semibold text-foreground">{label}</SidebarGroupLabel>
      <SidebarMenu aria-label={label} className="gap-0.5">
        {pages.map(({ name, Icon }) => (
          <SidebarMenuItem key={name}>
            <SidebarMenuButton
              aria-current={name === current ? 'page' : undefined}
              isActive={name === current}
              onClick={() => onPick(name)}
            >
              <Icon aria-hidden="true" />
              <span>{name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  ));

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-3">
        {lines.map((width) => (
          <span className={`h-2 rounded-sm bg-muted ${width}`} key={width} />
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar7() {
  const [current, setCurrent] = useState('Contracts');
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const found = findPages(query);
  const pick = (name: string) => {
    setCurrent(name);
    setQuery('');
  };
  const openFirst = () => {
    const first = found.at(0)?.pages.at(0);
    if (query.trim() !== '' && first) pick(first.name);
  };

  // Only while the focus is in this menu. Everywhere else the key belongs to the page around it.
  const jumpToSearch = (event: KeyboardEvent) => {
    if (!isSearchKey(event)) return;
    event.preventDefault();
    event.stopPropagation();
    search.current?.focus();
  };

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar
            aria-label="Main"
            className="w-52 shrink-0 @max-sm:w-full"
            collapsible="none"
            onKeyDown={jumpToSearch}
          >
            <SidebarHeader>
              <Search onEnter={openFirst} onQuery={setQuery} query={query} ref={search} />
            </SidebarHeader>
            <SidebarContent className="gap-3">
              <Groups current={current} found={found} onPick={pick} />
              <output className="px-4 text-sm">
                {found.length === 0 ? `No page for “${query}”` : ''}
              </output>
            </SidebarContent>
          </Sidebar>
          <Page title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
