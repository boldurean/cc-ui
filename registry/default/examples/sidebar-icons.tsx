'use client';

import {
  ChartColumnIcon,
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
  { title: 'Sites', icon: MapPinIcon },
];

const insights: Page[] = [
  { title: 'Reports', icon: ChartColumnIcon },
  { title: 'Settings', icon: SettingsIcon },
];

type PageLinksProps = { pages: Page[]; current: string; onPick: (title: string) => void };

const PageLinks = ({ pages, current, onPick }: PageLinksProps) => {
  const { setOpenMobile } = useSidebar();
  // On a phone the sidebar is a sheet, so it closes after the pick.
  const pick = (title: string) => {
    onPick(title);
    setOpenMobile(false);
  };

  return (
    <SidebarMenu>
      {pages.map(({ title, icon: Icon }) => (
        <SidebarMenuItem key={title}>
          <SidebarMenuButton
            aria-current={title === current ? 'page' : undefined}
            isActive={title === current}
            onClick={() => pick(title)}
            tooltip={title}
          >
            <Icon aria-hidden="true" />
            <span>{title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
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
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground">
          VB
        </span>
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
        <SidebarContent>
          <SidebarGroup>
            <PageLinks pages={work} current={current} onPick={setCurrent} />
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Insights</SidebarGroupLabel>
            <PageLinks pages={insights} current={current} onPick={setCurrent} />
          </SidebarGroup>
        </SidebarContent>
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
          Press the trigger to fold the sidebar to icons. Then point at one for its name.
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
};
