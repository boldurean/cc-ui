'use client';

import {
  FileTextIcon,
  type LucideIcon,
  MapPinIcon,
  PackageIcon,
  PinIcon,
  PinOffIcon,
  ServerIcon,
  TruckIcon,
} from 'lucide-react';
import { useId, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

type PageRow = {
  id: string;
  name: string;
  Icon: LucideIcon;
  time: string;
  note: string;
  facts: Record<string, string>;
};

// The last opened page stands first.
const pages: PageRow[] = [
  {
    id: 'order',
    name: 'PO-48213',
    Icon: FileTextIcon,
    time: '10:05',
    note: 'Hartmann',
    facts: { Sent: 'Fri 11 Dec', Due: 'Fri 18 Dec', Total: '€898.00' },
  },
  {
    id: 'server',
    name: 'Rack server, 2U',
    Icon: PackageIcon,
    time: '09:48',
    note: 'SR-220',
    facts: { 'In stock': '4', 'On order': '8', Price: '€5,800' },
  },
  {
    id: 'rack',
    name: 'Rack C4',
    Icon: ServerIcon,
    time: '09:15',
    note: 'Dublin, Hall 2',
    facts: { Used: '24 of 42U', Power: '4.4 kW', Air: '23 °C' },
  },
  {
    id: 'orders',
    name: 'Orders',
    Icon: FileTextIcon,
    time: '08:50',
    note: 'All sites',
    facts: { Open: '6', Late: '1', Received: '14' },
  },
  {
    id: 'northlink',
    name: 'Northlink',
    Icon: FileTextIcon,
    time: 'Mon',
    note: 'Supplier',
    facts: { Orders: '12', Open: '2', Last: 'Mon 14 Dec' },
  },
  {
    id: 'stock',
    name: 'Stock, Dublin',
    Icon: PackageIcon,
    time: 'Mon',
    note: 'Hall 1 and Hall 2',
    facts: { Parts: '128', Low: '3', Counted: 'Mon 7 Dec' },
  },
  {
    id: 'cork',
    name: 'Cork, Hall 2',
    Icon: MapPinIcon,
    time: 'Fri',
    note: 'Site',
    facts: { Racks: '8', Power: '31 kW', Air: '22 °C' },
  },
  {
    id: 'deliveries',
    name: 'Deliveries',
    Icon: TruckIcon,
    time: 'Fri',
    note: '3 today',
    facts: { First: '09:30', Next: '11:00', Last: '14:15' },
  },
];

const lines = ['w-5/6', 'w-5/8', 'w-full', 'w-5/7', 'w-1/2', 'w-9/10', 'w-2/3', 'w-4/5'];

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

// The pin takes the place of the time. A touch screen has no hover: there the open page has the pin.
const pinOnHover =
  'opacity-0 data-popup-open:opacity-100 group-hover/menu-item:opacity-100 group-has-[:focus-visible]/menu-item:opacity-100 pointer-coarse:hidden';
const timeOffHover =
  'group-hover/menu-item:opacity-0 group-has-[:focus-visible]/menu-item:opacity-0 group-has-data-popup-open/menu-item:opacity-0';

type PinProps = { page: PageRow; isCurrent: boolean; isPinned: boolean; onPin: () => void };

const PinButton = ({ page, isCurrent, isPinned, onPin }: PinProps) => {
  const words = isPinned ? 'Unpin' : 'Pin to the top';
  const Icon = isPinned ? PinOffIcon : PinIcon;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <SidebarMenuAction
            aria-label={`${words}, ${page.name}`}
            className={`w-6 rounded-md peer-data-[size=default]/menu-button:top-1 ${isCurrent ? '' : pinOnHover}`}
            onClick={onPin}
            type="button"
          />
        }
      >
        <Icon aria-hidden="true" className="size-3.5" />
      </TooltipTrigger>
      <TooltipPopup side="right">{words}</TooltipPopup>
    </Tooltip>
  );
};

type RowProps = PinProps & { rowId: string; onOpen: () => void };

const Row = ({ rowId, onOpen, ...pinProps }: RowProps) => {
  const { page, isCurrent, isPinned } = pinProps;
  const { name, time, Icon } = page;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        aria-current={isCurrent ? 'page' : undefined}
        id={rowId}
        isActive={isCurrent}
        onClick={onOpen}
      >
        <Icon aria-hidden="true" />
        <span>{name}</span>
      </SidebarMenuButton>
      {!isPinned && !isCurrent && (
        <SidebarMenuBadge
          className={`right-2 px-0 font-normal text-muted-foreground delay-0 duration-0 ${timeOffHover}`}
        >
          {time}
        </SidebarMenuBadge>
      )}
      <PinButton {...pinProps} />
    </SidebarMenuItem>
  );
};

const NoPages = ({ children }: { children: string }) => (
  <p className="flex h-8 items-center px-2 text-muted-foreground text-sm">{children}</p>
);

type GroupProps = {
  pages: PageRow[];
  currentId: string;
  toRowId: (id: string) => string;
  onOpen: (id: string) => void;
  onPin: (page: PageRow) => void;
};

type RowsProps = GroupProps & { label: string; isPinned: boolean };

const Rows = ({ label, isPinned, pages, currentId, toRowId, onOpen, onPin }: RowsProps) => (
  <SidebarMenu aria-label={label} className="gap-0.5">
    {pages.map((page) => (
      <Row
        isCurrent={page.id === currentId}
        isPinned={isPinned}
        key={page.id}
        onOpen={() => onOpen(page.id)}
        onPin={() => onPin(page)}
        page={page}
        rowId={toRowId(page.id)}
      />
    ))}
  </SidebarMenu>
);

const PinnedGroup = (props: GroupProps) => (
  <SidebarGroup>
    <SidebarGroupLabel>Pinned</SidebarGroupLabel>
    <Rows isPinned label="Pinned" {...props} />
    {props.pages.length === 0 && <NoPages>No pinned pages</NoPages>}
  </SidebarGroup>
);

type RecentGroupProps = GroupProps & { canClear: boolean; onClear: () => void };

const RecentGroup = ({ canClear, onClear, ...props }: RecentGroupProps) => (
  <SidebarGroup className="pt-0">
    <SidebarGroupLabel>Recent</SidebarGroupLabel>
    <SidebarGroupAction
      aria-disabled={!canClear}
      className="top-1.5 right-2 aspect-auto h-5 w-auto px-2 text-muted-foreground text-xs aria-disabled:pointer-events-none aria-disabled:opacity-50"
      onClick={onClear}
      type="button"
    >
      Clear<span className="sr-only"> recent pages</span>
    </SidebarGroupAction>
    <Rows isPinned={false} label="Recent" {...props} />
    {props.pages.length === 0 && <NoPages>No recent pages</NoPages>}
  </SidebarGroup>
);

const Page = ({ name, note, facts }: PageRow) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-3.5 rounded-xl border bg-background p-4">
      <div aria-live="polite">
        <p className="font-semibold text-base text-foreground leading-5">{name}</p>
        <p className="text-muted-foreground text-xs leading-4">{note}</p>
      </div>
      <dl className="flex flex-col gap-2 border-b pb-3.5 text-sm">
        {Object.entries(facts).map(([fact, value]) => (
          <div className="flex justify-between gap-2 whitespace-nowrap" key={fact}>
            <dt className="text-muted-foreground">{fact}</dt>
            <dd className="tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="flex flex-col gap-3">
        {lines.map((width) => (
          <span className={`h-2 rounded-sm bg-muted ${width}`} key={width} />
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar11() {
  const idBase = useId();
  const [currentId, setCurrentId] = useState('order');
  const [pinned, setPinned] = useState(['orders', 'stock', 'deliveries']);
  const [cleared, setCleared] = useState<string[]>([]);
  const [said, setSaid] = useState('');

  const current = pages.find(({ id }) => id === currentId);
  const pinnedPages = pinned.flatMap((id) => pages.filter((page) => page.id === id));
  const recentPages = pages.filter(({ id }) => !pinned.includes(id) && !cleared.includes(id));
  const toClear = recentPages.map(({ id }) => id).filter((id) => id !== currentId);
  const toRowId = (id: string) => `${idBase}-${id}`;

  // The row moves to the other list and loses the focus, so it gets it back there.
  const pin = ({ id, name }: PageRow) => {
    const isPinned = pinned.includes(id);
    flushSync(() => {
      setPinned(isPinned ? pinned.filter((other) => other !== id) : [...pinned, id]);
      setSaid(isPinned ? `${name} is back in Recent` : `${name} is pinned`);
    });
    document.getElementById(toRowId(id))?.focus();
  };
  const shared = { currentId, toRowId, onOpen: setCurrentId, onPin: pin };

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-94 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar
            aria-label="Main"
            className="w-55 shrink-0 @max-sm:w-full @md:w-60"
            collapsible="none"
          >
            <TooltipProvider>
              <SidebarContent className="gap-0">
                <PinnedGroup pages={pinnedPages} {...shared} />
                <RecentGroup
                  canClear={toClear.length > 0}
                  onClear={() => setCleared([...cleared, ...toClear])}
                  pages={recentPages}
                  {...shared}
                />
              </SidebarContent>
            </TooltipProvider>
            <output className="sr-only">{said}</output>
          </Sidebar>
          {current && <Page {...current} />}
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
