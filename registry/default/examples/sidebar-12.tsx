'use client';

import {
  CalendarIcon,
  FileTextIcon,
  LockIcon,
  type LucideIcon,
  PackageIcon,
  ServerIcon,
  ShieldCheckIcon,
  TruckIcon,
  UsersIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';

type PageRow = { name: string; Icon: LucideIcon; whyLocked?: string };

const pages: PageRow[] = [
  { name: 'Orders', Icon: FileTextIcon },
  { name: 'Deliveries', Icon: TruckIcon },
  { name: 'Stock', Icon: PackageIcon },
  { name: 'Racks', Icon: ServerIcon },
  { name: 'Visits', Icon: CalendarIcon },
  {
    name: 'Contracts',
    Icon: ShieldCheckIcon,
    whyLocked: 'Purchasing only, ask Fergal Coffey',
  },
  { name: 'People', Icon: UsersIcon },
];

const lines = [
  { name: 'w-12/25', amount: 'w-10' },
  { name: 'w-3/5', amount: 'w-7' },
  { name: 'w-2/5', amount: 'w-9' },
  { name: 'w-27/50', amount: 'w-6' },
  { name: 'w-11/25', amount: 'w-10' },
  { name: 'w-29/50', amount: 'w-8' },
  { name: 'w-1/2', amount: 'w-7' },
  { name: 'w-21/50', amount: 'w-9' },
];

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

// The row stays active, so hover, a press and the keyboard all bring up the reason.
const LockedRow = ({ name, Icon, whyLocked }: PageRow) => (
  <Popover>
    <PopoverTrigger
      openOnHover
      render={
        <SidebarMenuButton className="text-sidebar-foreground/72 hover:text-sidebar-foreground/72 active:text-sidebar-foreground/72 data-popup-open:bg-sidebar-accent" />
      }
    >
      <Icon aria-hidden="true" />
      <span className="flex-1">
        {name}
        <span className="sr-only">, locked</span>
      </span>
      <LockIcon aria-hidden="true" />
    </PopoverTrigger>
    <PopoverPopup side="right" tooltipStyle>
      <p>{whyLocked}</p>
    </PopoverPopup>
  </Popover>
);

type RowProps = { page: PageRow; isCurrent: boolean; onOpen: () => void };

const OpenRow = ({ page: { name, Icon }, isCurrent, onOpen }: RowProps) => (
  <SidebarMenuButton
    aria-current={isCurrent ? 'page' : undefined}
    isActive={isCurrent}
    onClick={onOpen}
  >
    <Icon aria-hidden="true" />
    <span>{name}</span>
  </SidebarMenuButton>
);

const Person = () => (
  <div className="flex items-center gap-2">
    <Avatar aria-hidden="true">
      <AvatarFallback className="bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0">
      <p className="truncate font-medium text-foreground text-sm leading-4.5">Vasilii Boldurean</p>
      <p className="truncate text-xs leading-4">Site lead</p>
    </div>
  </div>
);

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-4">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-7">
        {lines.map(({ name, amount }) => (
          <span className="flex justify-between" key={name}>
            <span className={`h-2 rounded-sm bg-muted ${name}`} />
            <span className={`h-2 rounded-sm bg-muted ${amount}`} />
          </span>
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar12() {
  const [current, setCurrent] = useState('Stock');

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-94 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarContent>
              <SidebarGroup className="pt-4">
                <SidebarMenu className="gap-0.5">
                  {pages.map((page) => (
                    <SidebarMenuItem key={page.name}>
                      {page.whyLocked ? (
                        <LockedRow {...page} />
                      ) : (
                        <OpenRow
                          isCurrent={page.name === current}
                          onOpen={() => setCurrent(page.name)}
                          page={page}
                        />
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="px-4 pb-4">
              <Person />
            </SidebarFooter>
          </Sidebar>
          <Page title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
