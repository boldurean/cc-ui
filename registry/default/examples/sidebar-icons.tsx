'use client';

import {
  ChartColumnIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  FileTextIcon,
  HouseIcon,
  type LucideIcon,
  MapPinIcon,
  PackageIcon,
  SettingsIcon,
  TruckIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from '@/registry/default/ui/sidebar';

type Page = { title: string; icon: LucideIcon };

const work: Page[] = [
  { title: 'Overview', icon: HouseIcon },
  { title: 'Orders', icon: FileTextIcon },
  { title: 'Stock', icon: PackageIcon },
  { title: 'Transfers', icon: TruckIcon },
];

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];

const insights: Page[] = [
  { title: 'Reports', icon: ChartColumnIcon },
  { title: 'Settings', icon: SettingsIcon },
];

type PickProps = { current: string; onPick: (title: string) => void };

const PageLinks = ({ pages, current, onPick }: PickProps & { pages: Page[] }) =>
  pages.map(({ title, icon: Icon }) => (
    <SidebarMenuItem key={title}>
      <SidebarMenuButton
        aria-current={title === current ? 'page' : undefined}
        isActive={title === current}
        onClick={() => onPick(title)}
        tooltip={title}
      >
        <Icon aria-hidden="true" />
        <span>{title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  ));

const SitesBelow = ({ current, onPick }: PickProps) => (
  <Collapsible defaultOpen render={<SidebarMenuItem />}>
    <CollapsibleTrigger render={<SidebarMenuButton />}>
      <MapPinIcon aria-hidden="true" />
      <span>Sites</span>
      <ChevronRightIcon
        aria-hidden="true"
        className="ms-auto transition-transform duration-200 in-data-panel-open:rotate-90 motion-reduce:transition-none"
      />
    </CollapsibleTrigger>
    <CollapsiblePanel className="-mx-1 px-1 motion-reduce:transition-none">
      <SidebarMenuSub className="me-0 pe-0">
        {sites.map((site) => (
          <SidebarMenuSubItem key={site}>
            <SidebarMenuSubButton
              aria-current={site === current ? 'page' : undefined}
              className="w-full"
              isActive={site === current}
              onClick={() => onPick(site)}
              render={(props) => <button {...props} type="button" />}
            >
              {site}
            </SidebarMenuSubButton>
          </SidebarMenuSubItem>
        ))}
      </SidebarMenuSub>
    </CollapsiblePanel>
  </Collapsible>
);

const SitesBeside = ({ current, onPick }: PickProps) => (
  <SidebarMenuItem>
    <Menu>
      <MenuTrigger
        render={<SidebarMenuButton isActive={sites.includes(current)} tooltip="Sites" />}
      >
        <MapPinIcon aria-hidden="true" />
        <span>Sites</span>
      </MenuTrigger>
      <MenuPopup align="start" side="right">
        {sites.map((site) => (
          <MenuItem key={site} onClick={() => onPick(site)}>
            {site}
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  </SidebarMenuItem>
);

const Sites = (picking: PickProps) => {
  const { isMobile, state } = useSidebar();
  const isFolded = state === 'collapsed' && !isMobile;
  return isFolded ? <SitesBeside {...picking} /> : <SitesBelow {...picking} />;
};

const Pages = ({ current, onPick }: PickProps) => {
  const { setOpenMobile } = useSidebar();
  const pick = (title: string) => {
    onPick(title);
    setOpenMobile(false);
  };
  const picking = { current, onPick: pick };

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarMenu>
          <PageLinks pages={work} {...picking} />
          <Sites {...picking} />
        </SidebarMenu>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Insights</SidebarGroupLabel>
        <SidebarMenu>
          <PageLinks pages={insights} {...picking} />
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  );
};

const Product = () => (
  <SidebarMenu>
    <SidebarMenuItem>
      <SidebarMenuButton size="lg">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <PackageIcon aria-hidden="true" />
        </span>
        <span className="grid text-left leading-tight">
          <span className="font-semibold">Depot</span>
          <span className="text-xs text-muted-foreground">Stock and transfers</span>
        </span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
);

const Person = () => (
  <SidebarMenu>
    <SidebarMenuItem>
      <SidebarMenuButton size="lg">
        <Avatar aria-hidden="true">
          <AvatarFallback className="bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
            VB
          </AvatarFallback>
        </Avatar>
        <span className="grid flex-1 text-left leading-tight">
          <span className="font-semibold">Vasilii Boldurean</span>
          <span className="truncate text-xs text-muted-foreground">vasilii@example.com</span>
        </span>
        <ChevronsUpDownIcon aria-hidden="true" className="text-muted-foreground" />
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
);

export const SidebarIconsExample = () => {
  const [current, setCurrent] = useState('Orders');

  return (
    <SidebarProvider>
      <Sidebar aria-label="Main" collapsible="icon" variant="inset">
        <SidebarHeader>
          <Product />
        </SidebarHeader>
        <Pages current={current} onPick={setCurrent} />
        <SidebarFooter>
          <Person />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="text-sm font-medium">{current}</h1>
        </header>
        <p className="p-6 text-sm text-muted-foreground">
          Press the trigger to fold the sidebar to icons. Then point at one for its name, or press
          Sites for the pages in it.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
};
