'use client';

import { MenuIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Card } from '@/registry/default/ui/card';
import {
  Drawer,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/registry/default/ui/navigation-menu';

type Page = { title: string; note: string };
type LinksProps = { current: string; onGo: (title: string) => void };

const regions = [
  {
    name: 'Ireland',
    column: 'Open tickets',
    sites: [
      { name: 'Dublin', tag: 'Home site', tickets: 6 },
      { name: 'Cork', tag: '', tickets: 2 },
    ],
  },
  {
    name: 'England',
    column: '',
    sites: [
      { name: 'Leeds', tag: '', tickets: 3 },
      { name: 'Bristol', tag: '', tickets: 0 },
    ],
  },
];

const stockPages: Page[] = [
  { title: 'All equipment', note: 'Servers, networks, laptops' },
  { title: 'Order soon', note: 'What runs out this month' },
  { title: 'Racks and shelves', note: 'Where each thing stands' },
];

const orders: Page = { title: 'Orders', note: '18 are on their way' };

const sitePages: Page[] = regions.flatMap(({ sites }) =>
  sites.map(({ name, tickets }) => ({ title: name, note: `${tickets} open tickets` }))
);

const pages = [...sitePages, ...stockPages, orders];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

const SiteLinks = ({ current, onGo }: LinksProps) =>
  regions.map(({ name, column, sites }) => (
    <div className="mt-1 border-t pt-1 first:mt-0 first:border-t-0 first:pt-0" key={name}>
      <div className="flex justify-between px-3 pt-1.5 pb-1 text-muted-foreground text-xs leading-4">
        <p>{name}</p>
        <p aria-hidden="true">{column}</p>
      </div>
      <ul aria-label={name}>
        {sites.map((site) => (
          <li key={site.name}>
            <NavigationMenuLink
              active={site.name === current}
              className="flex h-9 items-center gap-4 py-0"
              closeOnClick
              href={addressOf(site.name)}
              onClick={() => onGo(site.name)}
            >
              <span className="flex-1 font-medium">{site.name}</span>
              <span className="text-muted-foreground text-xs">{site.tag}</span>
              <Badge
                className={site.tickets > 0 ? 'tabular-nums' : 'bg-transparent tabular-nums'}
                variant="secondary"
              >
                {site.tickets}
                <span className="sr-only"> open tickets</span>
              </Badge>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
    </div>
  ));

const PageLinks = ({ links, current, onGo }: LinksProps & { links: Page[] }) => (
  <ul>
    {links.map(({ title, note }) => (
      <li key={title}>
        <NavigationMenuLink
          active={title === current}
          closeOnClick
          href={addressOf(title)}
          onClick={() => onGo(title)}
        >
          <span className="block font-medium leading-5">{title}</span>
          <span className="block text-muted-foreground text-xs leading-4">{note}</span>
        </NavigationMenuLink>
      </li>
    ))}
  </ul>
);

const Heading = ({ name, children }: { name: string; children: ReactNode }) => (
  <NavigationMenuItem>
    <NavigationMenuTrigger className="pe-2">
      {name}
      <NavigationMenuIcon />
    </NavigationMenuTrigger>
    <NavigationMenuContent>{children}</NavigationMenuContent>
  </NavigationMenuItem>
);

const MainMenu = ({ current, onGo }: LinksProps) => (
  <NavigationMenu aria-label="Main" className="max-sm:hidden">
    <NavigationMenuList>
      <Heading name="Sites">
        <div className="w-68">
          <SiteLinks current={current} onGo={onGo} />
        </div>
      </Heading>
      <Heading name="Stock">
        <div className="w-56">
          <PageLinks current={current} links={stockPages} onGo={onGo} />
        </div>
      </Heading>
      <NavigationMenuItem>
        <NavigationMenuLink
          active={current === orders.title}
          className={navigationMenuTriggerStyle()}
          href={addressOf(orders.title)}
          onClick={() => onGo(orders.title)}
        >
          {orders.title}
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuPopup />
  </NavigationMenu>
);

// On a phone one button holds every link of the bar.
const PhoneMenu = ({ current, onGo }: LinksProps) => {
  const [open, setOpen] = useState(false);
  const go = (title: string) => {
    onGo(title);
    setOpen(false);
  };

  return (
    <Drawer onOpenChange={setOpen} open={open}>
      <DrawerTrigger
        render={<Button aria-label="Menu" className="sm:hidden" size="icon" variant="ghost" />}
      >
        <MenuIcon aria-hidden="true" />
      </DrawerTrigger>
      <DrawerPopup showBar>
        <DrawerHeader>
          <DrawerTitle>Equipment</DrawerTitle>
        </DrawerHeader>
        <DrawerPanel>
          <NavigationMenu aria-label="Main" className="-mx-3" orientation="vertical">
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <SiteLinks current={current} onGo={go} />
              </NavigationMenuItem>
              <NavigationMenuItem className="border-t pt-2">
                <PageLinks current={current} links={[...stockPages, orders]} onGo={go} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu7() {
  const [current, setCurrent] = useState('Dublin');
  const page = pages.find(({ title }) => title === current);

  return (
    <Card className="w-full max-w-md">
      <div className="flex h-14 items-center gap-3 border-b ps-5 pe-4 max-sm:pe-3">
        <p className="font-bold text-base">Equipment</p>
        <MainMenu current={current} onGo={setCurrent} />
        <Avatar className="ms-auto [--avatar-size:--spacing(7)]">
          <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
            <span aria-hidden="true">VB</span>
            <span className="sr-only">Vasilii Boldurean</span>
          </AvatarFallback>
        </Avatar>
        <PhoneMenu current={current} onGo={setCurrent} />
      </div>
      <div aria-live="polite" className="m-4 h-52 rounded-lg bg-muted px-4 py-5">
        <p className="font-bold text-xl">{page?.title}</p>
        <p className="text-muted-foreground text-sm">{page?.note}</p>
      </div>
    </Card>
  );
}
