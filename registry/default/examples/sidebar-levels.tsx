'use client';

import {
  ArrowLeftIcon,
  BookOpenIcon,
  FileTextIcon,
  MapPinIcon,
  PackageIcon,
  SearchIcon,
  TruckIcon,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from 'cn';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Separator } from '@/registry/default/ui/separator';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/registry/default/ui/sidebar';

type Level = 'main' | 'manual';

const main = [
  { title: 'Orders', icon: FileTextIcon },
  { title: 'Stock', icon: PackageIcon },
  { title: 'Transfers', icon: TruckIcon },
  { title: 'Sites', icon: MapPinIcon },
];

const manual = ['First order', 'Sites and bays', 'Book a transfer', 'Count stock'];

// One level leaves 24 px to its side while the other arrives, 180 ms ease-out.
// Both stay in one grid cell, and the one not shown is inert, so Tab never lands in it.
const slide = {
  main: { shown: 'translate-x-0 opacity-100', hidden: '-translate-x-6 opacity-0' },
  manual: { shown: 'translate-x-0 opacity-100', hidden: 'translate-x-6 opacity-0' },
} as const;

const LevelPanel = ({
  level,
  shown,
  children,
}: {
  level: Level;
  shown: boolean;
  children: React.ReactNode;
}) => (
  <div
    inert={!shown}
    className={cn(
      'flex flex-col gap-2 [grid-area:1/1] transition-[translate,opacity] duration-180 ease-out motion-reduce:translate-x-0 motion-reduce:transition-opacity',
      shown ? slide[level].shown : slide[level].hidden
    )}
  >
    {children}
  </div>
);

type PickProps = { current: string; onPick: (title: string) => void };

const MainLevel = ({ current, onPick }: PickProps) => (
  <SidebarGroup>
    <SidebarMenu>
      {main.map(({ title, icon: Icon }) => (
        <SidebarMenuItem key={title}>
          <SidebarMenuButton
            aria-current={title === current ? 'page' : undefined}
            isActive={title === current}
            onClick={() => onPick(title)}
          >
            <Icon aria-hidden="true" />
            <span>{title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  </SidebarGroup>
);

const ManualLevel = ({ current, onPick, onBack }: PickProps & { onBack: () => void }) => (
  <SidebarGroup>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton onClick={onBack}>
          <ArrowLeftIcon aria-hidden="true" />
          <span className="font-medium">Main navigation</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem className="py-1">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search the manual"
            placeholder="Search the manual"
            type="search"
          />
        </InputGroup>
      </SidebarMenuItem>
    </SidebarMenu>
    <SidebarGroupLabel>Getting started</SidebarGroupLabel>
    <SidebarMenu>
      {manual.map((title) => (
        <SidebarMenuItem key={title}>
          <SidebarMenuButton
            aria-current={title === current ? 'page' : undefined}
            isActive={title === current}
            onClick={() => onPick(title)}
          >
            {title}
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  </SidebarGroup>
);

type LevelsProps = {
  level: Level;
  places: Record<Level, string>;
  onLevel: (level: Level) => void;
  onPick: (title: string) => void;
};

const Levels = ({ level, places, onLevel, onPick }: LevelsProps) => {
  const { setOpenMobile } = useSidebar();
  // On a phone the sidebar is a sheet, so it closes after the pick.
  const pick = (title: string) => {
    onPick(title);
    setOpenMobile(false);
  };

  return (
    <SidebarContent className="grid">
      <LevelPanel level="main" shown={level === 'main'}>
        <MainLevel current={places.main} onPick={pick} />
      </LevelPanel>
      <LevelPanel level="manual" shown={level === 'manual'}>
        <ManualLevel current={places.manual} onBack={() => onLevel('main')} onPick={pick} />
      </LevelPanel>
    </SidebarContent>
  );
};

export const SidebarLevelsExample = () => {
  const [level, setLevel] = useState<Level>('main');
  const [places, setPlaces] = useState({ main: 'Orders', manual: 'First order' });
  const pick = (title: string) => setPlaces({ ...places, [level]: title });

  return (
    <SidebarProvider>
      <Sidebar aria-label="Main" variant="inset">
        <Levels level={level} onLevel={setLevel} onPick={pick} places={places} />
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={level === 'manual'} onClick={() => setLevel('manual')}>
                <BookOpenIcon aria-hidden="true" />
                <span>Manual</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="text-sm font-medium">{places[level]}</h1>
        </header>
        <p className="p-6 text-sm text-muted-foreground">Open the manual from the footer.</p>
      </SidebarInset>
    </SidebarProvider>
  );
};
