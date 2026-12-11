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
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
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
      {customers.map((name) => (
        <MenuItem key={name} onClick={() => onPick(name)}>
          {name}
        </MenuItem>
      ))}
    </MenuPopup>
  </Menu>
);

const Configurations = ({
  current,
  onPick,
}: {
  current: string;
  onPick: (name: string) => void;
}) => (
  <SidebarMenuItem>
    <SidebarMenuButton>
      <LayersIcon aria-hidden="true" />
      <span>Configurations</span>
    </SidebarMenuButton>
    <SidebarMenuSub>
      {configurations.map((name) => (
        <SidebarMenuSubItem key={name}>
          <SidebarMenuSubButton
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

const Link = ({ title, icon: Icon }: { title: string; icon: typeof FileTextIcon }) => (
  <SidebarMenuItem>
    <SidebarMenuButton>
      <Icon aria-hidden="true" />
      <span>{title}</span>
    </SidebarMenuButton>
  </SidebarMenuItem>
);

const Footer = () => (
  <SidebarMenu>
    <Link title="Manual" icon={BookOpenIcon} />
    <li className="flex items-center justify-between px-2 py-1 text-xs text-muted-foreground">
      <span>v4.12</span>
      <span className="font-medium">What’s new</span>
    </li>
  </SidebarMenu>
);

export const SidebarCustomerExample = () => {
  const [customer, setCustomer] = useState('Harbour Logistics');
  const [current, setCurrent] = useState('Racking');

  return (
    <SidebarProvider>
      <Sidebar variant="inset">
        <SidebarHeader>
          <SidebarGroupLabel>Selected customer</SidebarGroupLabel>
          <CustomerSwitcher customer={customer} onPick={setCustomer} />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Design</SidebarGroupLabel>
            <SidebarMenu>
              <Configurations current={current} onPick={setCurrent} />
              <Link title="Bill of materials" icon={FileTextIcon} />
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Administration</SidebarGroupLabel>
            <SidebarMenu>
              <Link title="Projects" icon={FolderIcon} />
              <Link title="Users" icon={UsersIcon} />
              <Link title="Roles" icon={SettingsIcon} />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <Footer />
        </SidebarFooter>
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
