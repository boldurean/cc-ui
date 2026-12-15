'use client';

import { ChevronsUpDownIcon, PlusIcon, ThermometerIcon, UsersIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';

const sites = {
  Dublin: { street: '12 Canal Road', lines: ['w-11/20', 'w-17/25', 'w-12/25'] },
  Cork: { street: '3 Harbor Street', lines: ['w-3/5', 'w-11/25'] },
  Leeds: { street: '40 Mill Lane', lines: ['w-1/2', 'w-16/25', 'w-2/5', 'w-3/5'] },
  Bristol: { street: '8 Station Road', lines: ['w-16/25'] },
};

type Site = keyof typeof sites;

const pages = [
  { name: 'People', Icon: UsersIcon },
  { name: 'Server room', Icon: ThermometerIcon },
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

const SiteTrigger = ({ site }: { site: Site }) => (
  <MenuTrigger
    render={<SidebarMenuButton className="data-popup-open:bg-sidebar-accent" size="lg" />}
  >
    <span
      aria-hidden="true"
      className="flex size-7 shrink-0 items-center justify-center rounded-md border bg-background font-semibold text-foreground"
    >
      {site.slice(0, 1)}
    </span>
    <span className="grid flex-1 text-left">
      <span className="font-medium text-foreground leading-4.5">
        <span className="sr-only">Site: </span>
        {site}
      </span>
      <span className="truncate text-xs leading-4">{sites[site].street}</span>
    </span>
    <ChevronsUpDownIcon aria-hidden="true" />
  </MenuTrigger>
);

const SiteSwitcher = ({ site, onPick }: { site: Site; onPick: (site: Site) => void }) => (
  <Menu>
    <SiteTrigger site={site} />
    <MenuPopup align="start" className="min-w-(--anchor-width)">
      <MenuRadioGroup aria-label="Site" onValueChange={onPick} value={site}>
        {Object.keys(sites).map((name) => (
          <MenuRadioItem closeOnClick key={name} value={name}>
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex size-5 items-center justify-center rounded-sm bg-muted font-semibold text-muted-foreground text-xs"
              >
                {name.slice(0, 1)}
              </span>
              {name}
            </span>
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuItem>
        <PlusIcon aria-hidden="true" />
        Add a site
      </MenuItem>
    </MenuPopup>
  </Menu>
);

type SitePagesProps = { site: Site; current: string; onPick: (name: string) => void };

const SitePages = ({ site, current, onPick }: SitePagesProps) => (
  <SidebarGroup className="pt-1">
    <SidebarGroupLabel aria-live="polite" className="font-semibold text-foreground">
      In {site}
    </SidebarGroupLabel>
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
  </SidebarGroup>
);

const Page = ({ title, lines }: { title: string; lines: string[] }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="flex flex-col gap-4">
        {lines.map((width) => (
          <span className="flex items-center gap-3" key={width}>
            <span className="size-6 shrink-0 rounded-full bg-muted" />
            <span className={`h-2 rounded-sm bg-muted ${width}`} />
          </span>
        ))}
      </div>
    </div>
  </div>
);

export function Sidebar4() {
  const [site, setSite] = useState<Site>('Dublin');
  const [current, setCurrent] = useState('People');

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Site" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SiteSwitcher onPick={setSite} site={site} />
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
              <SitePages current={current} onPick={setCurrent} site={site} />
            </SidebarContent>
          </Sidebar>
          <Page lines={sites[site].lines} title={current} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
