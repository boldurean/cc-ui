'use client';

import {
  ChevronRightIcon,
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
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/registry/default/ui/sidebar';

type Entry = { name: string; Icon: LucideIcon; pages?: string[] };

const entries: Entry[] = [
  { name: 'Orders', Icon: FileTextIcon, pages: ['Open orders', 'Past orders'] },
  {
    name: 'Stock',
    Icon: PackageIcon,
    pages: ['All equipment', 'Running low', 'On its way', 'Returns'],
  },
  { name: 'Racks', Icon: ServerIcon },
  { name: 'Deliveries', Icon: TruckIcon, pages: ['Due today', 'Late', 'Delivered'] },
  { name: 'Contracts', Icon: ShieldCheckIcon },
  { name: 'Tickets', Icon: TicketIcon },
  { name: 'People', Icon: UsersIcon },
];

// Pages that need a look get a dot, and these words say what the dot means.
const warnings: Record<string, string> = { 'Running low': '3 parts to order' };

const pairs = [
  ['w-16/25', 'w-2/5'],
  ['w-4/5', 'w-12/25'],
  ['w-14/25', 'w-1/3'],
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

type PickProps = { current: string; onPick: (name: string) => void };

const Warning = ({ words }: { words: string }) => (
  <span className="ms-auto size-1.5 shrink-0 rounded-full bg-warning">
    <span className="sr-only">{words}</span>
  </span>
);

const SubPages = ({ pages, current, onPick }: PickProps & { pages: string[] }) => (
  <SidebarMenuSub className="me-0 gap-0.5 pe-0">
    {pages.map((name) => (
      <SidebarMenuSubItem key={name}>
        <SidebarMenuSubButton
          aria-current={name === current ? 'page' : undefined}
          className="w-full sm:h-8"
          isActive={name === current}
          onClick={() => onPick(name)}
          render={(props) => <button {...props} type="button" />}
        >
          {name}
          {warnings[name] && <Warning words={warnings[name]} />}
        </SidebarMenuSubButton>
      </SidebarMenuSubItem>
    ))}
  </SidebarMenuSub>
);

type GroupProps = PickProps & {
  entry: Required<Entry>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const Group = ({ entry, open, onOpenChange, current, onPick }: GroupProps) => {
  const { name, Icon, pages } = entry;

  return (
    <Collapsible onOpenChange={onOpenChange} open={open} render={<SidebarMenuItem />}>
      <CollapsibleTrigger
        className={pages.includes(current) ? 'text-sidebar-accent-foreground' : undefined}
        render={<SidebarMenuButton />}
      >
        <Icon aria-hidden="true" />
        {name}
        <ChevronRightIcon
          aria-hidden="true"
          className="ms-auto transition-transform duration-200 in-data-panel-open:rotate-90 motion-reduce:transition-none"
        />
      </CollapsibleTrigger>
      {/* 4 px of room at the sides, so the panel does not cut the edge of the current page. */}
      <CollapsiblePanel className="-mx-1 px-1 motion-reduce:transition-none">
        <SubPages current={current} onPick={onPick} pages={pages} />
      </CollapsiblePanel>
    </Collapsible>
  );
};

const Entries = ({ current, onPick }: PickProps) => {
  const [openName, setOpenName] = useState('Stock');

  return (
    <SidebarMenu className="gap-0.5">
      {entries.map(({ name, Icon, pages }) =>
        pages ? (
          <Group
            current={current}
            entry={{ name, Icon, pages }}
            key={name}
            onOpenChange={(open) => setOpenName(open ? name : '')}
            onPick={onPick}
            open={name === openName}
          />
        ) : (
          <SidebarMenuItem key={name}>
            <SidebarMenuButton
              aria-current={name === current ? 'page' : undefined}
              isActive={name === current}
              onClick={() => onPick(name)}
            >
              <Icon aria-hidden="true" />
              {name}
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      )}
    </SidebarMenu>
  );
};

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-5">
        {pairs.map(([first, second]) => (
          <span className="flex flex-col gap-2" key={first}>
            <span className={`h-2 rounded-sm bg-muted ${first}`} />
            <span className={`h-2 rounded-sm bg-muted ${second}`} />
          </span>
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar3() {
  const [current, setCurrent] = useState('Running low');

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <Entries current={current} onPick={setCurrent} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <Page title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
