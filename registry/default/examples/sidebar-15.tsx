'use client';

import {
  CalendarIcon,
  type LucideIcon,
  PackageIcon,
  ServerIcon,
  TicketIcon,
  TruckIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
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
import { TooltipProvider } from '@/registry/default/ui/tooltip';

type Entry = { id: string; title: string; place: string; end: string };
type PageRow = { id: string; name: string; Icon: LucideIcon; kind: string; entries: Entry[] };

const pages: PageRow[] = [
  {
    id: 'tickets',
    name: 'Tickets',
    Icon: TicketIcon,
    kind: 'open',
    entries: [
      { id: 'disk', title: 'Disk light is red', place: 'Cork, rack B2', end: '11:20' },
      { id: 'laptop', title: 'Laptop for a new starter', place: 'Dublin, floor 2', end: '10:52' },
      { id: 'network', title: 'No network on floor 3', place: 'Leeds', end: '09:55' },
      { id: 'dock', title: 'Dock does not charge', place: 'Dublin, floor 2', end: '09:10' },
      { id: 'fan', title: 'Fan is loud, rack A3', place: 'Dublin, Hall 1', end: 'Mon' },
      { id: 'license', title: 'Backup license ends', place: 'Bristol', end: 'Mon' },
      { id: 'screen', title: 'Screen stays black', place: 'Leeds', end: 'Mon' },
      { id: 'badge', title: 'Badge does not open', place: 'Dublin, Hall 2', end: 'Fri' },
      { id: 'printer', title: 'Printer is offline', place: 'Bristol', end: 'Fri' },
      { id: 'second', title: 'Second screen', place: 'Cork, floor 1', end: 'Fri' },
      { id: 'slow', title: 'Network is slow', place: 'Leeds', end: 'Thu' },
      { id: 'old', title: 'Old laptops to collect', place: 'Dublin, floor 1', end: 'Thu' },
    ],
  },
  {
    id: 'stock',
    name: 'Stock',
    Icon: PackageIcon,
    kind: 'low',
    entries: [
      { id: 'cable', title: 'Patch cable, 3 m', place: 'Dublin', end: '4 left' },
      { id: 'drive', title: 'Hard drive, 8 TB', place: 'Cork', end: '2 left' },
      { id: 'spare-dock', title: 'Dock', place: 'Leeds', end: '1 left' },
    ],
  },
  {
    id: 'racks',
    name: 'Racks',
    Icon: ServerIcon,
    kind: 'almost full',
    entries: [
      { id: 'c2', title: 'Rack C2', place: 'Dublin, Hall 2', end: '40 of 42U' },
      { id: 'a4', title: 'Rack A4', place: 'Dublin, Hall 1', end: '38 of 42U' },
    ],
  },
  {
    id: 'deliveries',
    name: 'Deliveries',
    Icon: TruckIcon,
    kind: 'today',
    entries: [
      { id: 'two-racks', title: '2 racks', place: 'Hartmann', end: '09:30' },
      { id: 'switches', title: '3 switches', place: 'Northlink', end: '11:00' },
      { id: 'cables', title: '40 cables', place: 'Hartmann', end: '14:15' },
    ],
  },
  {
    id: 'visits',
    name: 'Visits',
    Icon: CalendarIcon,
    kind: 'planned',
    entries: [
      { id: 'new-disk', title: 'Replace a disk', place: 'Cork, rack B2', end: 'Wed 16 Dec' },
      { id: 'check', title: 'Check rack C4', place: 'Dublin, Hall 2', end: 'Thu 14 Jan' },
    ],
  },
];

// A state of its own in place of SidebarProvider: no cookie and no ⌘B inside a page that has both.
// The menu counts as folded, so every icon brings up its name.
const ownState: SidebarContextProps = {
  state: 'collapsed',
  open: false,
  setOpen: () => undefined,
  openMobile: false,
  setOpenMobile: () => undefined,
  isMobile: false,
  toggleSidebar: () => undefined,
};

const Rail = ({ currentId, onOpen }: { currentId: string; onOpen: (id: string) => void }) => (
  <Sidebar aria-label="Main" className="w-12 shrink-0" collapsible="none">
    <SidebarContent>
      <SidebarGroup className="pt-4">
        <TooltipProvider delay={200}>
          <SidebarMenu>
            {pages.map(({ id, name, Icon }) => (
              <SidebarMenuItem key={id}>
                <SidebarMenuButton
                  aria-current={id === currentId ? 'page' : undefined}
                  isActive={id === currentId}
                  onClick={() => onOpen(id)}
                  tooltip={name}
                >
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </TooltipProvider>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter className="items-center pb-4">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className="bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
          VB
        </AvatarFallback>
      </Avatar>
      <span className="sr-only">Signed in as Vasilii Boldurean</span>
    </SidebarFooter>
  </Sidebar>
);

type EntryRowProps = { entry: Entry; isOpen: boolean; isNew: boolean; onOpen: () => void };

const EntryRow = ({ entry: { title, place, end }, isOpen, isNew, onOpen }: EntryRowProps) => (
  <li className="border-t first:border-t-0">
    <button
      aria-current={isOpen ? 'true' : undefined}
      className="flex h-16 w-full cursor-pointer flex-col justify-center gap-1 px-4 text-start outline-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current=true]:bg-primary/4 dark:aria-[current=true]:bg-primary/16"
      onClick={onOpen}
      type="button"
    >
      <span className={`w-full truncate text-sm leading-5 ${isNew ? 'font-semibold' : ''}`}>
        {title}
        {isNew && <span className="sr-only">, new</span>}
      </span>
      <span className="flex w-full justify-between gap-2 text-muted-foreground text-xs leading-4">
        <span className="truncate">{place}</span>
        <span className="shrink-0 tabular-nums">{end}</span>
      </span>
    </button>
  </li>
);

type ListProps = {
  page: PageRow;
  openIds: readonly string[];
  newIds: readonly string[];
  onOpen: (id: string) => void;
};

const List = ({ page: { name, kind, entries }, openIds, newIds, onOpen }: ListProps) => (
  <div className="min-w-0 flex-1 py-2 pe-2">
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-background">
      <div
        aria-live="polite"
        className="flex h-13 shrink-0 items-center justify-between gap-2 border-b px-4"
      >
        <p className="font-semibold text-base text-foreground">{name}</p>
        <p className="whitespace-nowrap text-muted-foreground text-sm">
          {entries.length} {kind}
        </p>
      </div>
      <ScrollArea className="flex-1" key={name} overscrollContain scrollFade>
        <ul aria-label={name}>
          {entries.map((entry) => (
            <EntryRow
              entry={entry}
              isNew={newIds.includes(entry.id)}
              isOpen={openIds.includes(entry.id)}
              key={entry.id}
              onOpen={() => onOpen(entry.id)}
            />
          ))}
        </ul>
      </ScrollArea>
    </div>
  </div>
);

export function Sidebar15() {
  const [pageId, setPageId] = useState('tickets');
  // Each list remembers its open row.
  const [openRows, setOpenRows] = useState<Record<string, string>>({ tickets: 'laptop' });
  const [newIds, setNewIds] = useState(['disk', 'network']);
  const page = pages.find(({ id }) => id === pageId);

  const openRow = (id: string) => {
    setOpenRows({ ...openRows, [pageId]: id });
    setNewIds(newIds.filter((other) => other !== id));
  };

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="w-full max-w-82">
        <div
          className="group flex h-116 overflow-hidden rounded-2xl border bg-sidebar"
          data-collapsible="icon"
        >
          <Rail currentId={pageId} onOpen={setPageId} />
          {page && (
            <List newIds={newIds} onOpen={openRow} openIds={Object.values(openRows)} page={page} />
          )}
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
