'use client';

import { LockIcon, MenuIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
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

type Page = { title: string; note: string; locked?: boolean };
type LinksProps = { current: string; onGo: (title: string) => void };

const adminPages: Page[] = [
  { title: 'Team and roles', note: '6 people in the team' },
  { title: 'Licenses', note: '3 end within two weeks' },
  { title: 'Billing', note: 'Site lead only', locked: true },
];

const orderPages: Page[] = [
  { title: 'Open orders', note: '18 are on their way' },
  { title: 'To approve', note: '2 wait for a yes' },
  { title: 'Suppliers', note: 'Who we buy from' },
];

const stock: Page = { title: 'Stock', note: '1,284 parts in Dublin' };

const pages = [...adminPages, ...orderPages, stock];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

// A page that stays closed is no link, so nobody presses it for nothing. The line says who can.
const LockedPage = ({ title, note }: Page) => (
  <div className="flex items-center gap-3 px-3 py-2 text-base text-muted-foreground sm:text-sm">
    <span className="flex-1">
      <span className="block font-medium leading-5">{title}</span>
      <span className="block text-xs leading-4">{note}</span>
    </span>
    <LockIcon aria-hidden="true" className="size-4 shrink-0" />
    <span className="sr-only">Locked</span>
  </div>
);

const PageLink = ({ title, note, current, onGo }: Page & LinksProps) => (
  <NavigationMenuLink
    active={title === current}
    closeOnClick
    href={addressOf(title)}
    onClick={() => onGo(title)}
  >
    <span className="block font-medium leading-5">{title}</span>
    <span className="block text-muted-foreground text-xs leading-4">{note}</span>
  </NavigationMenuLink>
);

const PageLinks = ({ links, ...props }: LinksProps & { links: Page[] }) => (
  <ul>
    {links.map((page) => (
      <li key={page.title}>
        {page.locked ? <LockedPage {...page} /> : <PageLink {...page} {...props} />}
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
    <NavigationMenuContent>
      <div className="w-64">{children}</div>
    </NavigationMenuContent>
  </NavigationMenuItem>
);

const MainMenu = ({ current, onGo }: LinksProps) => (
  <NavigationMenu aria-label="Main" className="max-sm:hidden">
    <NavigationMenuList>
      <Heading name="Admin">
        <PageLinks current={current} links={adminPages} onGo={onGo} />
      </Heading>
      <Heading name="Orders">
        <PageLinks current={current} links={orderPages} onGo={onGo} />
      </Heading>
      <NavigationMenuItem>
        <NavigationMenuLink
          active={current === stock.title}
          className={navigationMenuTriggerStyle()}
          href={addressOf(stock.title)}
          onClick={() => onGo(stock.title)}
        >
          {stock.title}
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuPopup />
  </NavigationMenu>
);

const phoneSections = [
  { name: 'Admin', links: adminPages },
  { name: 'More', links: [...orderPages, stock] },
];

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
              {phoneSections.map(({ name, links }) => (
                <NavigationMenuItem key={name}>
                  <p className="px-3 pb-1 font-medium text-muted-foreground text-xs">{name}</p>
                  <PageLinks current={current} links={links} onGo={go} />
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu10() {
  const [current, setCurrent] = useState(stock.title);
  const page = pages.find(({ title }) => title === current);

  return (
    <Card className="w-full max-w-82">
      <div className="flex h-14 items-center gap-3 border-b ps-3 pe-4 max-sm:ps-5 max-sm:pe-3">
        <p className="font-bold text-base sm:hidden">Equipment</p>
        <MainMenu current={current} onGo={setCurrent} />
        <Avatar className="ms-auto [--avatar-size:--spacing(7)]">
          <AvatarFallback className="bg-ember-400/12 text-[.625rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
            <span aria-hidden="true">FC</span>
            <span className="sr-only">Fergal Coffey</span>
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
