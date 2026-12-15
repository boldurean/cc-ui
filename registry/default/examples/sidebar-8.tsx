'use client';

import {
  ArrowLeftIcon,
  FileTextIcon,
  type LucideIcon,
  PackageIcon,
  ServerIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
} from 'lucide-react';
import { type ReactNode, type Ref, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Badge } from '@/registry/default/ui/badge';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';

type Level = 'main' | 'settings';
type PageRow = { name: string; Icon?: LucideIcon; note?: string };

const mainPages: PageRow[] = [
  { name: 'Orders', Icon: FileTextIcon },
  { name: 'Stock', Icon: PackageIcon },
  { name: 'Racks', Icon: ServerIcon },
  { name: 'Deliveries', Icon: TruckIcon },
  { name: 'Contracts', Icon: ShieldCheckIcon },
  { name: 'Tickets', Icon: TicketIcon },
  { name: 'People', Icon: UsersIcon },
];

const settings: { label: string; pages: PageRow[] }[] = [
  { label: 'You', pages: [{ name: 'Profile' }, { name: 'Email notices' }, { name: 'Password' }] },
  { label: 'Dublin', pages: [{ name: 'Halls and racks' }, { name: 'Who has access' }] },
  { label: 'Company', pages: [{ name: 'Licenses', note: 'Ends Friday' }, { name: 'Bills' }] },
];

const lines = ['w-14/25', 'w-17/25', 'w-12/25'];

// The main menu waits on the left, the settings wait on the right.
const hiddenSide: Record<Level, string> = { main: '-translate-x-6', settings: 'translate-x-6' };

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

type LevelPanelProps = { level: Level; shown: boolean; children: ReactNode };

// Both menus share one grid cell. The one not shown is inert, so Tab never lands in it.
const LevelPanel = ({ level, shown, children }: LevelPanelProps) => (
  <div
    className={`flex flex-col gap-3 transition-[translate,opacity] duration-180 ease-out [grid-area:1/1] motion-reduce:translate-x-0 ${shown ? '' : `opacity-0 ${hiddenSide[level]}`}`}
    inert={!shown}
  >
    {children}
  </div>
);

type PagesProps = { pages: PageRow[]; current: string; onPick: (name: string) => void };

const Pages = ({ pages, current, onPick }: PagesProps) =>
  pages.map(({ name, Icon, note }) => (
    <SidebarMenuItem key={name}>
      <SidebarMenuButton
        aria-current={name === current ? 'page' : undefined}
        isActive={name === current}
        onClick={() => onPick(name)}
      >
        {Icon && <Icon aria-hidden="true" />}
        <span>{name}</span>
      </SidebarMenuButton>
      {note && (
        <SidebarMenuBadge className="right-2 px-0">
          <Badge variant="warning">{note}</Badge>
        </SidebarMenuBadge>
      )}
    </SidebarMenuItem>
  ));

type MenuProps = Omit<PagesProps, 'pages'> & { onLeave: () => void; door: Ref<HTMLButtonElement> };

const MainMenu = ({ current, onPick, onLeave, door }: MenuProps) => (
  <SidebarGroup>
    <SidebarMenu className="gap-0.5">
      <Pages current={current} onPick={onPick} pages={mainPages} />
      <SidebarMenuItem>
        <SidebarMenuButton onClick={onLeave} ref={door}>
          <SettingsIcon aria-hidden="true" />
          <span>Settings</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
);

const SettingsMenu = ({ current, onPick, onLeave, door }: MenuProps) => (
  <>
    <div className="px-2 pt-2">
      <SidebarMenuButton
        className="bg-sidebar-accent font-medium text-foreground"
        onClick={onLeave}
        ref={door}
      >
        <ArrowLeftIcon aria-hidden="true" />
        <span>
          Settings<span className="sr-only">, back to the main menu</span>
        </span>
      </SidebarMenuButton>
    </div>
    {settings.map(({ label, pages }) => (
      <SidebarGroup className="py-0" key={label}>
        <SidebarGroupLabel className="font-semibold text-foreground">{label}</SidebarGroupLabel>
        <SidebarMenu aria-label={label} className="gap-0.5">
          <Pages current={current} onPick={onPick} pages={pages} />
        </SidebarMenu>
      </SidebarGroup>
    ))}
  </>
);

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-5">
        {lines.map((width) => (
          <span className="flex items-center justify-between" key={width}>
            <span className={`h-2 rounded-sm bg-muted ${width}`} />
            <span className="h-4 w-7 rounded-full bg-muted" />
          </span>
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar8() {
  const [level, setLevel] = useState<Level>('settings');
  const [places, setPlaces] = useState({ main: 'Orders', settings: 'Email notices' });
  const toSettings = useRef<HTMLButtonElement>(null);
  const toMain = useRef<HTMLButtonElement>(null);
  const pick = (name: string) => setPlaces({ ...places, [level]: name });

  // The focus moves to the row that leads back, since the pressed one is gone.
  const show = (next: Level) => {
    flushSync(() => setLevel(next));
    const door = { main: toSettings, settings: toMain }[next];
    door.current?.focus();
  };

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarContent className="grid overflow-x-clip">
              <LevelPanel level="main" shown={level === 'main'}>
                <MainMenu
                  current={places.main}
                  door={toSettings}
                  onLeave={() => show('settings')}
                  onPick={pick}
                />
              </LevelPanel>
              <LevelPanel level="settings" shown={level === 'settings'}>
                <SettingsMenu
                  current={places.settings}
                  door={toMain}
                  onLeave={() => show('main')}
                  onPick={pick}
                />
              </LevelPanel>
            </SidebarContent>
          </Sidebar>
          <Page title={places[level]} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
