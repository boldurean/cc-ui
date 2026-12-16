'use client';

import { FileTextIcon, MapPinIcon, ServerIcon, TruckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Sidebar,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';
import { Spinner } from '@/registry/default/ui/spinner';

const pages = [
  { name: 'Racks', Icon: ServerIcon, waiting: null },
  { name: 'Tickets', Icon: FileTextIcon, waiting: 27 },
  { name: 'Deliveries', Icon: TruckIcon, waiting: 4 },
];

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'] as const;
type Site = (typeof sites)[number];

// Minutes since midnight, so 830 is 13:50.
const firstCounts: Record<Site, number> = { Dublin: 845, Leeds: 830, Bristol: 838, Cork: 832 };

// What a site held at its first count, and what has left its shelves since then.
const parts = [
  { name: 'Patch cable, 3 m', code: 'PC-204', Dublin: 310, Leeds: 340, Bristol: 85, Cork: 40 },
  { name: 'Fiber cable, 3 m', code: 'FC-210', Dublin: 120, Leeds: 96, Bristol: 60, Cork: 24 },
  { name: 'Cage nuts, 100', code: 'CN-018', Dublin: 1850, Leeds: 2410, Bristol: 640, Cork: 300 },
  { name: 'Power cable set', code: 'PW-112', Dublin: 52, Leeds: 40, Bristol: 16, Cork: 12 },
  { name: 'SSD, 960 GB', code: 'SD-018', Dublin: 30, Leeds: 18, Bristol: 9, Cork: 6 },
  { name: 'Rail kit, 2U', code: 'RK-220', Dublin: 14, Leeds: 12, Bristol: 7, Cork: 5 },
];
const gone: Record<string, number> = { 'PC-204': 20, 'CN-018': 10, 'SD-018': 2 };

const answerTime = 4000;

const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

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

const Pages = () => (
  <SidebarGroup className="@max-lg:hidden">
    <SidebarMenu className="gap-0.5">
      {pages.map(({ name, Icon, waiting }) => (
        <SidebarMenuItem key={name}>
          <SidebarMenuButton>
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </SidebarMenuButton>
          {waiting !== null && (
            <SidebarMenuBadge className="right-2 min-w-0 px-0">{waiting}</SidebarMenuBadge>
          )}
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  </SidebarGroup>
);

type SiteRowProps = {
  site: Site;
  time: string;
  syncing: boolean;
  isCurrent: boolean;
  onPick: () => void;
};

// The dots stand where the time was, so the row keeps its shape.
const SiteRow = ({ site, time, syncing, isCurrent, onPick }: SiteRowProps) => (
  <SidebarMenuItem>
    <SidebarMenuButton
      aria-current={isCurrent ? 'page' : undefined}
      isActive={isCurrent}
      onClick={onPick}
    >
      <MapPinIcon aria-hidden="true" />
      <span>{site}</span>
    </SidebarMenuButton>
    <SidebarMenuBadge className="right-2 min-w-0 px-0 font-normal">
      {syncing ? (
        <Spinner aria-label={`Syncing ${site}`} />
      ) : (
        <>
          <span className="sr-only">Counted at </span>
          {time}
        </>
      )}
    </SidebarMenuBadge>
  </SidebarMenuItem>
);

type StockProps = { site: Site; time: string; syncing: boolean; fresh: boolean };

const Stock = ({ site, time, syncing, fresh, onSync }: StockProps & { onSync: () => void }) => (
  <div className="min-w-0 flex-1 bg-background">
    <div className="flex h-16 items-center gap-3 border-b ps-5 pe-4">
      <p className="flex-1 font-semibold text-base">{site}</p>
      <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
        <span className="@max-xs:sr-only">Counted at </span>
        {time}
      </p>
      <Button disabled={syncing} focusableWhenDisabled onClick={onSync} size="sm" variant="outline">
        Sync
      </Button>
    </div>
    <ul aria-label={`Stock in ${site}`} className="text-sm tabular-nums">
      {parts.map(({ name, code, ...counts }) => (
        <li className="flex h-13 items-center gap-3 border-t px-5 first:border-t-0" key={code}>
          <span className="min-w-0 flex-1 font-medium">{name}</span>
          <span className="w-24 text-muted-foreground @max-xl:hidden">{code}</span>
          <span className="w-14 text-end">
            {(counts[site] - (fresh ? (gone[code] ?? 0) : 0)).toLocaleString('en')}
            <span className="sr-only"> in stock</span>
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export function Spinner6() {
  const [current, setCurrent] = useState<Site>('Leeds');
  const [counted, setCounted] = useState(firstCounts);
  const [queue, setQueue] = useState<Site[]>(['Leeds']);
  const next = queue.at(0);
  const factsOf = (site: Site) => ({
    site,
    time: clock(counted[site]),
    syncing: queue.includes(site),
  });

  // Sites sync one after the other. Each count ends three minutes after the newest one.
  useEffect(() => {
    if (next === undefined) return undefined;
    const answer = window.setTimeout(() => {
      setCounted((times) => ({ ...times, [next]: Math.max(...Object.values(times)) + 3 }));
      setQueue((waiting) => waiting.filter((site) => site !== next));
    }, answerTime);
    return () => window.clearTimeout(answer);
  }, [next]);

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-2xl">
        <div className="flex overflow-hidden rounded-2xl border @max-lg:flex-col">
          <Sidebar
            aria-label="Main"
            className="h-auto w-53 shrink-0 border-e @max-lg:w-full @max-lg:border-e-0 @max-lg:border-b"
            collapsible="none"
          >
            <Pages />
            <SidebarGroup>
              <SidebarGroupLabel>Stock</SidebarGroupLabel>
              <SidebarMenu className="gap-0.5">
                {sites.map((site) => (
                  <SiteRow
                    {...factsOf(site)}
                    isCurrent={site === current}
                    key={site}
                    onPick={() => setCurrent(site)}
                  />
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </Sidebar>
          <Stock
            {...factsOf(current)}
            fresh={counted[current] !== firstCounts[current]}
            onSync={() => setQueue([...queue, current])}
          />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
