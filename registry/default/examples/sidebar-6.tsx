'use client';

import {
  BellIcon,
  ChevronsUpDownIcon,
  FileTextIcon,
  LogOutIcon,
  MoonIcon,
  PackageIcon,
  PencilIcon,
  ServerIcon,
  ShieldCheckIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';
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
  { name: 'Racks', Icon: ServerIcon },
  { name: 'Deliveries', Icon: TruckIcon },
  { name: 'Contracts', Icon: ShieldCheckIcon },
  { name: 'Tickets', Icon: TicketIcon },
  { name: 'People', Icon: UsersIcon },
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

type PickProps = { onPick: (name: string) => void };

const Pages = ({ current, onPick }: PickProps & { current: string }) => (
  <SidebarMenu className="gap-0.5">
    {pages.map(({ name, Icon }) => (
      <SidebarMenuItem key={name}>
        <SidebarMenuButton
          aria-current={name === current ? 'page' : undefined}
          isActive={name === current}
          onClick={() => onPick(name)}
        >
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ))}
  </SidebarMenu>
);

const Person = () => (
  <MenuTrigger
    render={<SidebarMenuButton className="data-popup-open:bg-sidebar-accent" size="lg" />}
  >
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
    <span className="grid flex-1 text-left">
      <span className="truncate font-medium text-foreground leading-4.5">Vasilii Boldurean</span>
      <span className="truncate text-xs leading-4">Site lead, Dublin</span>
    </span>
    <ChevronsUpDownIcon aria-hidden="true" />
  </MenuTrigger>
);

type AccountMenuProps = PickProps & { dark: boolean; onDark: (dark: boolean) => void };

const AccountMenu = ({ dark, onDark, onPick }: AccountMenuProps) => (
  <Menu>
    <Person />
    <MenuPopup align="start" className="min-w-(--anchor-width)" side="top">
      <MenuItem onClick={() => onPick('Profile')}>
        <PencilIcon aria-hidden="true" />
        Edit profile
      </MenuItem>
      <MenuItem onClick={() => onPick('Email notices')}>
        <BellIcon aria-hidden="true" />
        Email notices
      </MenuItem>
      <MenuCheckboxItem checked={dark} onCheckedChange={onDark} variant="switch">
        <span className="flex items-center gap-2">
          <MoonIcon aria-hidden="true" className="-mx-0.5 opacity-80" />
          Dark mode
        </span>
      </MenuCheckboxItem>
      <MenuSeparator />
      <MenuItem>
        <LogOutIcon aria-hidden="true" />
        Sign out
      </MenuItem>
    </MenuPopup>
  </Menu>
);

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-3 *:rounded-sm *:bg-muted">
        <span className="h-2 w-2/5" />
        <span className="h-18 rounded-lg!" />
        <span className="h-2 w-4/5" />
        <span className="h-2 w-3/5" />
      </div>
    </div>
  </div>
);

export function Sidebar6() {
  const [current, setCurrent] = useState('Tickets');
  const [dark, setDark] = useState(false);

  return (
    <SidebarContext.Provider value={ownState}>
      {/* The ink of the current page is set again here, so it follows when only this window is dark. */}
      <div
        className={`@container w-full max-w-md [--sidebar-accent-foreground:var(--foreground)] ${dark ? 'dark' : ''}`}
      >
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarContent>
              <SidebarGroup>
                <Pages current={current} onPick={setCurrent} />
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <AccountMenu dark={dark} onDark={setDark} onPick={setCurrent} />
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
          <Page title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
