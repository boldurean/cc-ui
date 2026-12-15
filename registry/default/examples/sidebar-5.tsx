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
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from '@/registry/default/ui/sidebar';
import { TooltipProvider } from '@/registry/default/ui/tooltip';

type PageRow = { name: string; Icon: LucideIcon; alert?: string };

const pages: PageRow[] = [
  { name: 'Orders', Icon: FileTextIcon },
  { name: 'Stock', Icon: PackageIcon },
  { name: 'Racks', Icon: ServerIcon },
  { name: 'Deliveries', Icon: TruckIcon, alert: '2 late' },
  { name: 'Contracts', Icon: ShieldCheckIcon },
  { name: 'Tickets', Icon: TicketIcon },
  { name: 'People', Icon: UsersIcon },
];

// A state of its own in place of SidebarProvider: no cookie and no ⌘B inside a page that has both.
const toState = (open: boolean, setOpen: (open: boolean) => void): SidebarContextProps => ({
  state: open ? 'expanded' : 'collapsed',
  open,
  setOpen,
  openMobile: false,
  setOpenMobile: () => undefined,
  isMobile: false,
  toggleSidebar: () => setOpen(!open),
});

// Folded, the alert is a dot on the icon. Open, it is a badge at the end of the row.
const Alert = ({ words }: { words: string }) => (
  <>
    <span className="pointer-events-none absolute top-1 right-1 hidden size-2 rounded-full border border-sidebar bg-destructive group-data-[collapsible=icon]:block">
      <span className="sr-only">{words}</span>
    </span>
    <SidebarMenuBadge className="right-2 px-0">
      <Badge variant="error">{words}</Badge>
    </SidebarMenuBadge>
  </>
);

const TooltipWords = ({ name, alert }: Pick<PageRow, 'name' | 'alert'>) => (
  <span className="flex gap-1.5">
    {name}
    {alert && <span className="text-destructive-foreground">{alert}</span>}
  </span>
);

const Pages = ({ current, onPick }: { current: string; onPick: (name: string) => void }) => (
  <SidebarMenu className="gap-0.5">
    {pages.map(({ name, Icon, alert }) => (
      <SidebarMenuItem key={name}>
        <SidebarMenuButton
          aria-current={name === current ? 'page' : undefined}
          isActive={name === current}
          onClick={() => onPick(name)}
          tooltip={{ children: <TooltipWords alert={alert} name={name} /> }}
        >
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </SidebarMenuButton>
        {alert && <Alert words={alert} />}
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
);

const Racks = () => (
  <div
    aria-hidden="true"
    className="grid grid-cols-3 gap-3.5 *:flex *:flex-col *:gap-1 [&_span]:rounded-sm [&_span]:bg-muted"
  >
    <div>
      <span className="h-2" />
      <span className="h-2" />
      <span className="h-5" />
      <span className="h-5" />
    </div>
    <div>
      <span className="h-5" />
      <span className="h-2" />
      <span className="h-2" />
      <span className="h-5" />
    </div>
    <div>
      <span className="h-2" />
      <span className="h-11" />
      <span className="h-2" />
    </div>
  </div>
);

// On a narrow place the open menu takes the whole width, and the page comes back when it folds.
const Page = ({ title, menuOpen }: { title: string; menuOpen: boolean }) => (
  <div className={`min-w-0 flex-1 py-2 pe-2 ${menuOpen ? '@max-sm:hidden' : ''}`}>
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <Racks />
    </div>
  </div>
);

export function Sidebar5() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('Racks');

  return (
    <SidebarContext.Provider value={toState(open, setOpen)}>
      <div className="@container w-full max-w-md">
        <div
          className="group flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar"
          data-collapsible={open ? '' : 'icon'}
        >
          <Sidebar
            aria-label="Main"
            className={`shrink-0 transition-[width] duration-500 ease-(--ease-out-circ) motion-reduce:transition-none ${open ? 'w-52 @max-sm:w-full' : 'w-12'}`}
            collapsible="none"
          >
            <SidebarHeader>
              <SidebarTrigger aria-expanded={open} className="size-8 sm:size-8" />
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup className="pt-0">
                <TooltipProvider delay={200}>
                  <Pages current={current} onPick={setCurrent} />
                </TooltipProvider>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <Page menuOpen={open} title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
