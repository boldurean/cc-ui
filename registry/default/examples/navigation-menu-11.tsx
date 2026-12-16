'use client';

import { ClockIcon, MenuIcon, PackageIcon, ServerIcon, TicketIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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

const recentPages = [
  { title: 'PO-48213', note: '240 patch cables from Hartmann', time: '11:42', Icon: PackageIcon },
  { title: 'Ticket 4812', note: 'A laptop that does not charge', time: '11:15', Icon: TicketIcon },
  { title: 'Rack C4', note: 'Hall 2, 9 units free', time: '9:40', Icon: ServerIcon },
];

const history: Page = { title: 'Recent pages', note: 'What you opened in the last 30 days' };
const home: Page = { title: 'Home', note: 'Dublin, 18 orders on their way' };
const stock: Page = { title: 'Stock', note: '1,284 parts in Dublin' };

const pages: Page[] = [home, stock, history, ...recentPages];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

const rowClass = 'flex h-9 items-center gap-2.5 px-2.5 py-0';

const RecentLinks = ({ current, onGo }: LinksProps) => (
  <>
    <p className="px-2.5 pt-1.5 pb-1 text-muted-foreground text-xs leading-4">Today</p>
    <ul aria-label="Opened today">
      {recentPages.map(({ title, time, Icon }) => (
        <li key={title}>
          <NavigationMenuLink
            active={title === current}
            className={rowClass}
            closeOnClick
            href={addressOf(title)}
            onClick={() => onGo(title)}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <span className="flex-1 font-medium">{title}</span>
            <span className="text-muted-foreground text-xs tabular-nums">{time}</span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
    <div className="mt-1 border-t pt-1">
      <NavigationMenuLink
        active={history.title === current}
        className={rowClass}
        closeOnClick
        href={addressOf(history.title)}
        onClick={() => onGo(history.title)}
      >
        <ClockIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        See all
      </NavigationMenuLink>
    </div>
  </>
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
      <NavigationMenuItem>
        <NavigationMenuTrigger className="pe-2">
          Recent
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <div className="w-55">
            <RecentLinks {...props} />
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <BarLink {...props} title={stock.title} />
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
          <NavigationMenu aria-label="Main" className="-mx-2.5" orientation="vertical">
            <NavigationMenuList>
              {[home, stock].map(({ title }) => (
                <NavigationMenuItem key={title}>
                  <NavigationMenuLink
                    active={title === current}
                    className={`${rowClass} font-medium`}
                    href={addressOf(title)}
                    onClick={() => go(title)}
                  >
                    {title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem className="pt-2">
                <RecentLinks current={current} onGo={go} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu11() {
  const [current, setCurrent] = useState(home.title);
  const page = pages.find(({ title }) => title === current);

  return (
    <Card className="w-full max-w-82">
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
      <div aria-live="polite" className="m-4 h-48 rounded-lg bg-muted px-4 py-5">
        <p className="font-bold text-xl">{page?.title}</p>
        <p className="text-muted-foreground text-sm">{page?.note}</p>
      </div>
    </Card>
  );
}
