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
type Report = Page & { fresh: boolean; drawing: ReactNode };
type LinksProps = { current: string; onGo: (title: string) => void };

const reports: Report[] = [
  {
    title: 'Stock by site',
    note: 'Dublin, Leeds, Bristol, Cork',
    fresh: false,
    drawing: <path d="M4 22V4M13 22V10M22 22V13M31 22V8" strokeWidth="4" />,
  },
  {
    title: 'Late deliveries',
    note: '2 so far this week',
    fresh: false,
    drawing: (
      <g strokeWidth="4">
        <path d="M3 4h18M3 12h12M3 20h24" />
        <path className="stroke-foreground/10" d="M29 4h4M23 12h10" />
      </g>
    ),
  },
  {
    title: 'Power use in Hall 1',
    note: 'Hour by hour, the last 7 days',
    fresh: true,
    drawing: (
      <>
        <path className="stroke-primary" d="M2 17l6-3 6 3 6-10 6 5 8-8" strokeWidth="2" />
        <path className="stroke-foreground/10" d="M2 23h32" />
      </>
    ),
  },
];

const stockPages: Page[] = [
  { title: 'All equipment', note: 'Servers, networks, laptops' },
  { title: 'Order soon', note: 'What runs out this month' },
];

const home: Page = { title: 'Home', note: 'Dublin, 18 orders on their way' };
const deliveries: Page = { title: 'Deliveries', note: '4 come this week' };

const pages: Page[] = [home, ...reports, ...stockPages, deliveries];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

const TwoLines = ({ title, note }: Page) => (
  <span className="min-w-0 flex-1">
    <span className="block font-medium leading-5">{title}</span>
    <span className="block text-muted-foreground text-xs leading-4">{note}</span>
  </span>
);

const ReportLinks = ({ current, onGo }: LinksProps) => (
  <ul aria-label="Reports">
    {reports.map(({ title, note, fresh, drawing }) => (
      <li key={title}>
        <NavigationMenuLink
          active={title === current}
          className="flex h-16 items-center gap-3 px-2.5 py-0"
          closeOnClick
          href={addressOf(title)}
          onClick={() => onGo(title)}
        >
          <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded-md border bg-background">
            <svg
              aria-hidden="true"
              className="h-6 w-9 fill-none stroke-foreground/30"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 36 24"
            >
              {drawing}
            </svg>
          </span>
          <TwoLines note={note} title={title} />
          {fresh && <Badge variant="cobalt">New</Badge>}
        </NavigationMenuLink>
      </li>
    ))}
  </ul>
);

const PageLinks = ({ links, current, onGo }: LinksProps & { links: Page[] }) => (
  <ul>
    {links.map(({ title, note }) => (
      <li key={title}>
        <NavigationMenuLink
          active={title === current}
          className="flex"
          closeOnClick
          href={addressOf(title)}
          onClick={() => onGo(title)}
        >
          <TwoLines note={note} title={title} />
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

const BarLink = ({ title, current, onGo }: LinksProps & { title: string }) => (
  <NavigationMenuItem>
    <NavigationMenuLink
      active={title === current}
      className={navigationMenuTriggerStyle()}
      href={addressOf(title)}
      onClick={() => onGo(title)}
    >
      {title}
    </NavigationMenuLink>
  </NavigationMenuItem>
);

const MainMenu = (props: LinksProps) => (
  <NavigationMenu aria-label="Main" className="max-sm:hidden">
    <NavigationMenuList>
      <BarLink {...props} title={home.title} />
      <Heading name="Reports">
        <div className="w-82">
          <ReportLinks {...props} />
        </div>
      </Heading>
      <Heading name="Stock">
        <div className="w-56">
          <PageLinks {...props} links={stockPages} />
        </div>
      </Heading>
      <BarLink {...props} title={deliveries.title} />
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
            <NavigationMenuList className="gap-4">
              <NavigationMenuItem>
                <PageLinks current={current} links={[home, ...stockPages, deliveries]} onGo={go} />
              </NavigationMenuItem>
              <NavigationMenuItem>
                <p className="px-3 pb-1 font-medium text-muted-foreground text-xs">Reports</p>
                <ReportLinks current={current} onGo={go} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu9() {
  const [current, setCurrent] = useState(home.title);
  const page = pages.find(({ title }) => title === current);

  return (
    <Card className="w-full max-w-md">
      <div className="flex h-14 items-center gap-3 border-b ps-3 pe-4 max-sm:ps-5 max-sm:pe-3">
        <p className="font-bold text-base sm:hidden">Equipment</p>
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
