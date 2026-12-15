'use client';

import {
  FileTextIcon,
  PackageIcon,
  ServerIcon,
  ShieldCheckIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';

const pages = [
  { name: 'Orders', Icon: FileTextIcon },
  { name: 'Stock', Icon: PackageIcon },
  { name: 'Racks', Icon: ServerIcon },
  { name: 'Deliveries', Icon: TruckIcon },
  { name: 'Contracts', Icon: ShieldCheckIcon },
  { name: 'Tickets', Icon: TicketIcon },
  { name: 'People', Icon: UsersIcon },
];

const lines = ['w-3/5', 'w-18/25', 'w-1/2', 'w-2/3'];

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

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-6">
        {lines.map((width) => (
          <span className="flex justify-between" key={width}>
            <span className={`h-2 rounded-sm bg-muted ${width}`} />
            <span className="h-2 w-8 rounded-sm bg-muted" />
          </span>
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar1() {
  const [current, setCurrent] = useState('Orders');

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu className="gap-0.5">
                  {pages.map(({ name, Icon }) => (
                    <SidebarMenuItem key={name}>
                      <SidebarMenuButton
                        aria-current={name === current ? 'page' : undefined}
                        isActive={name === current}
                        onClick={() => setCurrent(name)}
                      >
                        <Icon aria-hidden="true" />
                        <span>{name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <Page title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
