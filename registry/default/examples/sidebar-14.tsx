'use client';

import {
  CalendarIcon,
  ChartColumnIcon,
  ClipboardCheckIcon,
  FileTextIcon,
  LaptopIcon,
  type LucideIcon,
  MapPinIcon,
  PackageIcon,
  RefreshCwIcon,
  ServerIcon,
  ShieldCheckIcon,
  TagIcon,
  TicketIcon,
  TruckIcon,
  Undo2Icon,
  UsersIcon,
  WrenchIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

type PageRow = { name: string; Icon: LucideIcon; waiting?: number };
type Area = { id: string; name: string; toDo: PageRow[]; lookUp: PageRow[] };

const areas: Area[] = [
  {
    id: 'stock',
    name: 'Stock',
    toDo: [
      { name: 'Deliveries', Icon: TruckIcon },
      { name: 'Returns', Icon: Undo2Icon },
      { name: 'Stock count', Icon: ClipboardCheckIcon },
    ],
    lookUp: [
      { name: 'Parts', Icon: PackageIcon },
      { name: 'Racks', Icon: ServerIcon },
      { name: 'Suppliers', Icon: UsersIcon },
      { name: 'Sites', Icon: MapPinIcon },
    ],
  },
  {
    id: 'service',
    name: 'Service',
    toDo: [
      { name: 'Tickets', Icon: TicketIcon, waiting: 12 },
      { name: 'Visits', Icon: CalendarIcon, waiting: 3 },
      { name: 'Repairs', Icon: WrenchIcon, waiting: 5 },
    ],
    lookUp: [
      { name: 'Support contracts', Icon: ShieldCheckIcon },
      { name: 'Devices', Icon: LaptopIcon },
      { name: 'Spare parts', Icon: PackageIcon },
      { name: 'Guides', Icon: FileTextIcon },
    ],
  },
  {
    id: 'sales',
    name: 'Sales',
    toDo: [
      { name: 'Quotes', Icon: FileTextIcon, waiting: 3 },
      { name: 'Renewals', Icon: RefreshCwIcon, waiting: 1 },
      { name: 'Orders', Icon: PackageIcon },
    ],
    lookUp: [
      { name: 'Customers', Icon: UsersIcon },
      { name: 'Contracts', Icon: ShieldCheckIcon },
      { name: 'Prices', Icon: TagIcon },
      { name: 'Reports', Icon: ChartColumnIcon },
    ],
  },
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

const toWaiting = ({ toDo }: Area) => toDo.reduce((sum, { waiting = 0 }) => sum + waiting, 0);

// The open area shows its counts in the list. A closed one shows their sum, or a dot in a narrow menu.
const AreaTab = ({ area, isOpen }: { area: Area; isOpen: boolean }) => {
  const waiting = toWaiting(area);

  return (
    <TabsTab className="basis-0" value={area.id}>
      {area.name}
      {!isOpen && waiting > 0 && (
        <>
          <Badge aria-hidden="true" className="@max-2xs:hidden" variant="secondary">
            {waiting}
          </Badge>
          <span
            aria-hidden="true"
            className="absolute end-1 top-1 hidden size-1.5 rounded-full bg-primary @max-2xs:block"
          />
          <span className="sr-only">, {waiting} waiting</span>
        </>
      )}
    </TabsTab>
  );
};

type GroupProps = {
  label: string;
  pages: PageRow[];
  current?: string;
  onOpen: (name: string) => void;
};

const Group = ({ label, pages, current, onOpen }: GroupProps) => (
  <SidebarGroup className="px-3 py-0">
    <SidebarGroupLabel>{label}</SidebarGroupLabel>
    <SidebarMenu aria-label={label} className="gap-0.5">
      {pages.map(({ name, Icon, waiting }) => (
        <SidebarMenuItem key={name}>
          <SidebarMenuButton
            aria-current={name === current ? 'page' : undefined}
            isActive={name === current}
            onClick={() => onOpen(name)}
          >
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </SidebarMenuButton>
          {waiting && (
            <SidebarMenuBadge className="right-2 px-0">
              <Badge variant="secondary">
                {waiting}
                <span className="sr-only"> waiting</span>
              </Badge>
            </SidebarMenuBadge>
          )}
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  </SidebarGroup>
);

type AreaPanelProps = { area: Area; current?: string; onOpen: (name: string) => void };

const AreaPanel = ({ area: { id, toDo, lookUp }, ...props }: AreaPanelProps) => (
  <TabsPanel className="flex min-h-0 flex-col" value={id}>
    <SidebarContent>
      <Group label="To do" pages={toDo} {...props} />
      <Group label="Look up" pages={lookUp} {...props} />
    </SidebarContent>
  </TabsPanel>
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
      <p className="truncate text-xs leading-4">Site lead, Dublin</p>
    </div>
  </div>
);

// Each area remembers the page people had open in it.
const firstPlaces: Record<string, string> = {
  stock: 'Deliveries',
  service: 'Tickets',
  sales: 'Quotes',
};

export function Sidebar14() {
  const [openId, setOpenId] = useState('service');
  const [places, setPlaces] = useState(firstPlaces);

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-82">
        <div className="flex h-116 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-full" collapsible="none">
            <Tabs
              className="min-h-0 flex-1 gap-0"
              onValueChange={(id) => setOpenId(String(id))}
              value={openId}
            >
              <SidebarHeader className="p-3 pb-2">
                <TabsList aria-label="Area" className="w-full">
                  {areas.map((area) => (
                    <AreaTab area={area} isOpen={area.id === openId} key={area.id} />
                  ))}
                </TabsList>
              </SidebarHeader>
              {areas.map((area) => (
                <AreaPanel
                  area={area}
                  current={places[area.id]}
                  key={area.id}
                  onOpen={(name) => setPlaces({ ...places, [area.id]: name })}
                />
              ))}
            </Tabs>
            <SidebarFooter className="px-5 pb-5">
              <Person />
            </SidebarFooter>
          </Sidebar>
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
