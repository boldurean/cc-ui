'use client';

import {
  FileTextIcon,
  HouseIcon,
  type LucideIcon,
  MapPinIcon,
  PackageIcon,
  TruckIcon,
} from 'lucide-react';
import { type ComponentProps, useState } from 'react';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Separator } from '@/registry/default/ui/separator';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from '@/registry/default/ui/sidebar';

type Look = NonNullable<ComponentProps<typeof Sidebar>['variant']>;

const looks: readonly { label: string; value: Look }[] = [
  { label: 'Inset', value: 'inset' },
  { label: 'Sidebar', value: 'sidebar' },
  { label: 'Floating', value: 'floating' },
];

const pages: readonly { title: string; icon: LucideIcon }[] = [
  { title: 'Overview', icon: HouseIcon },
  { title: 'Orders', icon: FileTextIcon },
  { title: 'Stock', icon: PackageIcon },
  { title: 'Transfers', icon: TruckIcon },
  { title: 'Sites', icon: MapPinIcon },
];

type PagesProps = { current: string; onPick: (title: string) => void };

const Pages = ({ current, onPick }: PagesProps) => {
  const { setOpenMobile } = useSidebar();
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
          >
            <Icon aria-hidden="true" />
            <span>{title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
};

type LooksProps = { look: Look; onPick: (look: Look) => void };

const Looks = ({ look, onPick }: LooksProps) => (
  <SegmentedControl
    aria-label="Look of the sidebar"
    className="max-md:hidden"
    render={<RadioGroupPrimitive onValueChange={(value) => onPick(value as Look)} value={look} />}
  >
    {looks.map(({ label, value }) => (
      <SegmentedControlItem key={value} render={<RadioPrimitive.Root value={value} />}>
        {label}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

export const SidebarVariantsExample = () => {
  const [look, setLook] = useState<Look>('inset');
  const [current, setCurrent] = useState('Orders');

  return (
    <SidebarProvider>
      <Sidebar aria-label="Main" variant={look}>
        <SidebarContent>
          <SidebarGroup>
            <Pages current={current} onPick={setCurrent} />
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="text-sm font-medium">{current}</h1>
        </header>
        <div className="flex flex-col items-start gap-4 p-6">
          <Looks look={look} onPick={setLook} />
          <p className="text-sm text-muted-foreground md:hidden">
            On a phone every look opens as a sheet.
          </p>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};
