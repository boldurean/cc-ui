'use client';

import {
  BatteryMediumIcon,
  FileTextIcon,
  MenuIcon,
  PackageIcon,
  ServerIcon,
  ShieldCheckIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
  XIcon,
} from 'lucide-react';
import { type Ref, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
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

// The clock and the battery of the phone lie above the page and the menu.
const StatusBar = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-10 items-center justify-between px-5 text-foreground"
  >
    <span className="font-semibold text-sm tabular-nums">14:20</span>
    <BatteryMediumIcon className="size-5" />
  </div>
);

type PhonePageProps = {
  title: string;
  menuId: string;
  menuOpen: boolean;
  onMenu: () => void;
  opener: Ref<HTMLButtonElement>;
};

const PhonePage = ({ title, menuId, menuOpen, onMenu, opener }: PhonePageProps) => (
  <div className="flex h-full flex-col gap-3 px-4 pt-10" inert={menuOpen}>
    <div className="flex h-12 items-center gap-1">
      <Button
        aria-controls={menuId}
        aria-expanded={menuOpen}
        aria-label="Open the menu"
        className="-ms-2"
        onClick={onMenu}
        ref={opener}
        size="icon"
        variant="ghost"
      >
        <MenuIcon aria-hidden="true" />
      </Button>
      <p className="font-semibold text-base text-foreground">{title}</p>
    </div>
    {blocks.map((block) => (
      <span aria-hidden="true" className="h-22 shrink-0 rounded-lg bg-muted" key={block} />
    ))}
  </div>
);

const CloseRow = ({ onClose, closer }: { onClose: () => void; closer: Ref<HTMLButtonElement> }) => (
  <div className="flex h-11 items-center justify-between ps-3">
    <p className="font-semibold text-base text-foreground">Equipment</p>
    <Button aria-label="Close the menu" onClick={onClose} ref={closer} size="icon" variant="ghost">
      <XIcon aria-hidden="true" />
    </Button>
  </div>
);

const Person = () => (
  <div className="flex h-11 items-center gap-3 ps-3">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(9)]">
      <AvatarFallback className="bg-jade-500/12 text-jade-700 text-sm dark:bg-jade-400/16 dark:text-jade-300">
        TC
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-foreground text-sm leading-4.5">Tim Collins</p>
      <p className="truncate text-xs leading-4">Field engineer, Dublin</p>
    </div>
  </div>
);

const Pages = ({ current, onPick }: { current: string; onPick: (name: string) => void }) => (
  <SidebarMenu className="gap-0.5">
    {pages.map(({ name, Icon }) => (
      <SidebarMenuItem key={name}>
        <SidebarMenuButton
          aria-current={name === current ? 'page' : undefined}
          className="h-11 gap-3 px-3 text-base"
          isActive={name === current}
          onClick={() => onPick(name)}
        >
          <Icon aria-hidden="true" className="size-5" />
          <span>{name}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
);

export function Sidebar10() {
  const [current, setCurrent] = useState('Deliveries');
  const [open, setOpen] = useState(true);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // The pressed button leaves with its side, so the focus moves to its partner.
  const show = (next: boolean) => {
    flushSync(() => setOpen(next));
    const partner = next ? closer : opener;
    partner.current?.focus();
  };
  const pick = (name: string) => {
    setCurrent(name);
    show(false);
  };

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="relative isolate h-140 w-full max-w-82 overflow-hidden rounded-3xl border bg-background">
        <StatusBar />
        <PhonePage
          menuId={menuId}
          menuOpen={open}
          onMenu={() => show(true)}
          opener={opener}
          title={current}
        />
        <button
          aria-hidden="true"
          className={`absolute inset-0 z-10 bg-black/24 transition-opacity duration-300 motion-reduce:transition-none ${open ? '' : 'pointer-events-none opacity-0'}`}
          onClick={() => show(false)}
          tabIndex={-1}
          type="button"
        />
        <Sidebar
          aria-label="Main"
          className={`absolute inset-y-0 start-0 z-20 w-4/5 pt-10 transition-transform duration-500 ease-(--ease-out-circ) motion-reduce:transition-none ${open ? 'shadow-xl' : '-translate-x-full'}`}
          collapsible="none"
          id={menuId}
          inert={!open}
          onKeyDown={(event) => event.key === 'Escape' && show(false)}
        >
          <SidebarHeader>
            <CloseRow closer={closer} onClose={() => show(false)} />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup className="pt-0">
              <Pages current={current} onPick={pick} />
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="pb-4">
            <Person />
          </SidebarFooter>
        </Sidebar>
      </div>
    </SidebarContext.Provider>
  );
}
