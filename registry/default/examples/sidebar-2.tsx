'use client';

import {
  FileTextIcon,
  type LucideIcon,
  PackageIcon,
  ServerIcon,
  ShieldCheckIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';

type Count = { words: string; hint: string; tone: 'secondary' | 'error' };
type PageRow = { name: string; Icon: LucideIcon; count?: Count };

const pages: PageRow[] = [
  {
    name: 'Orders',
    Icon: FileTextIcon,
    count: { words: '4', hint: 'wait for you', tone: 'secondary' },
  },
  { name: 'Stock', Icon: PackageIcon },
  { name: 'Racks', Icon: ServerIcon },
  {
    name: 'Deliveries',
    Icon: TruckIcon,
    count: { words: '2 late', hint: 'deliveries', tone: 'error' },
  },
  { name: 'Contracts', Icon: ShieldCheckIcon },
  { name: 'Tickets', Icon: TicketIcon, count: { words: '12', hint: 'open', tone: 'secondary' } },
  { name: 'People', Icon: UsersIcon },
];

const blocks = ['first', 'second', 'third'];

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

const CountBadge = ({ words, hint, tone }: Count) => (
  <SidebarMenuBadge className="right-2 px-0">
    <Badge variant={tone}>
      {words} <span className="sr-only">{hint}</span>
    </Badge>
  </SidebarMenuBadge>
);

type PagesProps = { current: string; onPick: (name: string) => void };

const Pages = ({ current, onPick }: PagesProps) => (
  <SidebarMenu className="gap-0.5">
    {pages.map(({ name, Icon, count }) => (
      <SidebarMenuItem key={name}>
        <SidebarMenuButton
          aria-current={name === current ? 'page' : undefined}
          isActive={name === current}
          onClick={() => onPick(name)}
        >
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </SidebarMenuButton>
        {count && <CountBadge {...count} />}
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
);

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-2">
        {blocks.map((block) => (
          <span className="h-9 rounded-lg bg-muted" key={block} />
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar2() {
  const [current, setCurrent] = useState('Stock');

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <Pages current={current} onPick={setCurrent} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <Page title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
