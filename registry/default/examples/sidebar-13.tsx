'use client';

import {
  CalendarIcon,
  CircleAlertIcon,
  FileTextIcon,
  PackageIcon,
  ServerIcon,
  TruckIcon,
} from 'lucide-react';
import { type Ref, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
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

const pages = [
  { name: 'Orders', Icon: FileTextIcon },
  { name: 'Stock', Icon: PackageIcon },
  { name: 'Deliveries', Icon: TruckIcon },
  { name: 'Racks', Icon: ServerIcon },
  { name: 'Visits', Icon: CalendarIcon },
];

const deliveries = [
  { time: '09:30', supplier: 'Hartmann', goods: '2 racks' },
  { time: '11:00', supplier: 'Northlink', goods: '3 switches' },
  { time: '14:15', supplier: 'Hartmann', goods: '40 cables' },
];

const backup = [
  { fact: 'Needs', value: '4.2 TB' },
  { fact: 'Free', value: '1.1 TB' },
  { fact: 'Next try', value: 'Tonight at 02:10' },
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

type PagesProps = {
  current: string;
  currentRow: Ref<HTMLButtonElement>;
  onOpen: (name: string) => void;
};

const Pages = ({ current, currentRow, onOpen }: PagesProps) => (
  <SidebarMenu className="gap-0.5">
    {pages.map(({ name, Icon }) => (
      <SidebarMenuItem key={name}>
        <SidebarMenuButton
          aria-current={name === current ? 'page' : undefined}
          isActive={name === current}
          onClick={() => onOpen(name)}
          ref={name === current ? currentRow : undefined}
        >
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
);

const Details = () => (
  <Popover>
    <PopoverTrigger render={<Button size="sm" variant="outline" />}>Details</PopoverTrigger>
    <PopoverPopup align="start" className="w-64" side="top">
      <PopoverTitle className="text-base">Backup in Cork</PopoverTitle>
      <PopoverDescription className="mt-1.5">
        The backup disk is full. Make room before the next try.
      </PopoverDescription>
      <dl className="mt-3 flex flex-col gap-2 border-t pt-3 text-sm">
        {backup.map(({ fact, value }) => (
          <div className="flex justify-between gap-2" key={fact}>
            <dt className="text-muted-foreground">{fact}</dt>
            <dd className="tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </PopoverPopup>
  </Popover>
);

const BackupAlert = ({ onHide }: { onHide: () => void }) => (
  <Alert className="bg-background" variant="error">
    <CircleAlertIcon aria-hidden="true" />
    <AlertTitle>Backup in Cork failed</AlertTitle>
    <AlertDescription>
      <p>Today at 02:10</p>
      <div className="flex gap-1">
        <Details />
        <Button onClick={onHide} size="sm" variant="ghost">
          Hide
        </Button>
      </div>
    </AlertDescription>
  </Alert>
);

const Deliveries = () => (
  <ul className="flex flex-col divide-y">
    {deliveries.map(({ time, supplier, goods }) => (
      <li className="flex items-center justify-between gap-2 py-2.5" key={time}>
        <div className="min-w-0">
          <p className="truncate font-medium text-sm leading-5">{supplier}</p>
          <p className="truncate text-muted-foreground text-xs leading-4">{goods}</p>
        </div>
        <p className="text-muted-foreground text-sm tabular-nums">{time}</p>
      </li>
    ))}
  </ul>
);

const Lines = () => (
  <div aria-hidden="true" className="flex flex-col gap-6 pt-4">
    {lines.map((width) => (
      <span className="flex justify-between" key={width}>
        <span className={`h-2 rounded-sm bg-muted ${width}`} />
        <span className="h-2 w-8 rounded-sm bg-muted" />
      </span>
    ))}
  </div>
);

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-1 rounded-xl border bg-background p-4">
      <div aria-live="polite" className="h-9">
        <p className="font-semibold text-base text-foreground leading-5">{title}</p>
        {title === 'Deliveries' && (
          <p className="text-muted-foreground text-xs leading-4">{deliveries.length} today</p>
        )}
      </div>
      {title === 'Deliveries' ? <Deliveries /> : <Lines />}
    </div>
  </div>
);

export function Sidebar13() {
  const [current, setCurrent] = useState('Deliveries');
  const [hidden, setHidden] = useState(false);
  const currentRow = useRef<HTMLButtonElement>(null);

  // The pressed button leaves with the alert, so the focus moves to the open page in the menu.
  const hide = () => {
    flushSync(() => setHidden(true));
    currentRow.current?.focus();
  };

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-94 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar
            aria-label="Main"
            className="w-55 shrink-0 @max-sm:w-full @md:w-60"
            collapsible="none"
          >
            <SidebarContent>
              <SidebarGroup className="pt-4">
                <Pages current={current} currentRow={currentRow} onOpen={setCurrent} />
              </SidebarGroup>
            </SidebarContent>
            {!hidden && (
              <SidebarFooter>
                <BackupAlert onHide={hide} />
              </SidebarFooter>
            )}
          </Sidebar>
          <Page title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
