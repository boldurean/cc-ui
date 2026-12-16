'use client';

import {
  BookOpenIcon,
  ChevronsUpDownIcon,
  FileTextIcon,
  FolderIcon,
  LayersIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { Separator } from '@/registry/default/ui/separator';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/registry/default/ui/sidebar';

const customers = ['Harbour Logistics', 'Northgate Retail', 'Pennine Foods'];
const configurations = ['Racking', 'Cold store', 'Mezzanine'];

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((word) => word.at(0))
    .join('');

// The customer every page below works on. Changing it changes what the pages show.
const CustomerSwitcher = ({
  customer,
  onPick,
}: {
  customer: string;
  onPick: (name: string) => void;
}) => (
  <Menu>
    <MenuTrigger
      render={<SidebarMenuButton size="lg" className="border bg-background shadow-xs/5" />}
    >
      <span className="flex size-7 items-center justify-center rounded-md bg-sidebar-accent text-xs font-semibold">
        {initialsOf(customer)}
      </span>
      <span className="flex-1 truncate text-left font-medium">{customer}</span>
      <ChevronsUpDownIcon aria-hidden="true" className="text-muted-foreground" />
    </MenuTrigger>
    <MenuPopup align="start" className="min-w-(--anchor-width)">
      <MenuRadioGroup aria-label="Customer" onValueChange={onPick} value={customer}>
        {customers.map((name) => (
          <MenuRadioItem closeOnClick key={name} value={name}>
            {name}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

type PickProps = { current: string; onPick: (name: string) => void };

const Configurations = ({ current, onPick }: PickProps) => (
  <SidebarMenuItem>
    <SidebarMenuButton>
      <LayersIcon aria-hidden="true" />
      <span>Configurations</span>
    </SidebarMenuButton>
    <SidebarMenuSub>
      {configurations.map((name) => (
        <SidebarMenuSubItem key={name}>
          <SidebarMenuSubButton
            aria-current={name === current ? 'page' : undefined}
            isActive={name === current}
            render={({ children, ...props }) => (
              <button type="button" {...props} onClick={() => onPick(name)}>
                {children}
              </button>
            )}
          >
            <span>{name}</span>
          </SidebarMenuSubButton>
        </SidebarMenuSubItem>
      ))}
    </SidebarMenuSub>
  </SidebarMenuItem>
);

type PageLinkProps = PickProps & { title: string; icon: typeof FileTextIcon };

const PageLink = ({ title, icon: Icon, current, onPick }: PageLinkProps) => (
  <SidebarMenuItem>
    <SidebarMenuButton
      aria-current={title === current ? 'page' : undefined}
      isActive={title === current}
      onClick={() => onPick(title)}
    >
      <Icon aria-hidden="true" />
      <span>{title}</span>
    </SidebarMenuButton>
  </SidebarMenuItem>
);

const Pages = ({ current, onPick }: PickProps) => {
  const { setOpenMobile } = useSidebar();
  // On a phone the sidebar is a sheet, so it closes after the pick.
  const pick = (name: string) => {
    onPick(name);
    setOpenMobile(false);
  };
  const picking = { current, onPick: pick };

  return (
    <>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Design</SidebarGroupLabel>
          <SidebarMenu>
            <Configurations {...picking} />
            <PageLink icon={FileTextIcon} title="Bill of materials" {...picking} />
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Administration</SidebarGroupLabel>
          <SidebarMenu>
            <PageLink icon={FolderIcon} title="Projects" {...picking} />
            <PageLink icon={UsersIcon} title="Users" {...picking} />
            <PageLink icon={SettingsIcon} title="Roles" {...picking} />
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <PageLink icon={BookOpenIcon} title="Manual" {...picking} />
          <li className="flex items-center justify-between px-2 py-1 text-xs text-muted-foreground">
            <span>v4.12</span>
            <span className="font-medium">What’s new</span>
          </li>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
};

export const SidebarCustomerExample = () => {
  const [customer, setCustomer] = useState('Harbour Logistics');
  const [current, setCurrent] = useState('Racking');

  return (
    <SidebarProvider>
      <Sidebar aria-label="Main" variant="inset">
        <SidebarHeader>
          <SidebarGroupLabel>Selected customer</SidebarGroupLabel>
          <CustomerSwitcher customer={customer} onPick={setCustomer} />
        </SidebarHeader>
        <Pages current={current} onPick={setCurrent} />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="text-sm font-medium">
            {current} <span className="text-muted-foreground">for {customer}</span>
          </h1>
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
};
