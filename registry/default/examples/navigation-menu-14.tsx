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

const suppliers = [
  { title: 'Hartmann', note: 'Servers, racks, cables', open: 4 },
  { title: 'Northlink', note: 'Networks, storage', open: 2 },
];

const openOrders = suppliers.reduce((sum, { open }) => sum + open, 0);

const allSuppliers: Page = { title: 'All suppliers', note: `${openOrders} open orders` };

const orderPages: Page[] = [
  { title: 'Open orders', note: `${openOrders} are on their way` },
  { title: 'To approve', note: '2 wait for your yes' },
  { title: 'Past orders', note: 'Every order of the last two years' },
];

const prices: Page = { title: 'Prices', note: 'What each part costs, by supplier' };

const pages: Page[] = [...suppliers, allSuppliers, ...orderPages, prices];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

const TwoLines = ({ title, note }: Page) => (
  <span className="min-w-0 flex-1">
    <span className="block font-medium leading-5">{title}</span>
    <span className="block text-muted-foreground text-xs leading-4">{note}</span>
  </span>
);

const SupplierLinks = ({ current, onGo }: LinksProps) => (
  <>
    <ul aria-label="Suppliers">
      {suppliers.map(({ title, note, open }) => (
        <li key={title}>
          <NavigationMenuLink
            active={title === current}
            className="flex h-15 items-center gap-3 py-0"
            closeOnClick
            href={addressOf(title)}
            onClick={() => onGo(title)}
          >
            <Avatar
              aria-hidden="true"
              className="rounded-lg text-muted-foreground [--avatar-size:--spacing(9)]"
            >
              <AvatarFallback className="bg-secondary">{title.charAt(0)}</AvatarFallback>
            </Avatar>
            <TwoLines note={note} title={title} />
            <Badge variant="cobalt">{open} open</Badge>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
    <div className="mt-1 border-t pt-1">
      <NavigationMenuLink
        active={allSuppliers.title === current}
        className="flex h-9 items-center justify-between py-0"
        closeOnClick
        href={addressOf(allSuppliers.title)}
        onClick={() => onGo(allSuppliers.title)}
      >
        {allSuppliers.title}
        <span className="text-muted-foreground text-xs">{openOrders} open</span>
      </NavigationMenuLink>
    </div>
  </>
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

const MainMenu = ({ current, onGo }: LinksProps) => (
  <NavigationMenu aria-label="Main" className="max-sm:hidden">
    <NavigationMenuList>
      <Heading name="Suppliers">
        <div className="w-73">
          <SupplierLinks current={current} onGo={onGo} />
        </div>
      </Heading>
      <NavigationMenuItem>
        <NavigationMenuLink
          active={current === prices.title}
          className={navigationMenuTriggerStyle()}
          href={addressOf(prices.title)}
          onClick={() => onGo(prices.title)}
        >
          {prices.title}
        </NavigationMenuLink>
      </NavigationMenuItem>
      <Heading name="Orders">
        <div className="w-60">
          <PageLinks current={current} links={orderPages} onGo={onGo} />
        </div>
      </Heading>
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
        render={
          <Button aria-label="Menu" className="ms-auto sm:hidden" size="icon" variant="ghost" />
        }
      >
        <MenuIcon aria-hidden="true" />
      </DrawerTrigger>
      <DrawerPopup showBar>
        <DrawerHeader>
          <DrawerTitle>Buying</DrawerTitle>
        </DrawerHeader>
        <DrawerPanel>
          <NavigationMenu aria-label="Main" className="-mx-3" orientation="vertical">
            <NavigationMenuList className="gap-4">
              <NavigationMenuItem>
                <p className="px-3 pb-1 font-medium text-muted-foreground text-xs">Suppliers</p>
                <SupplierLinks current={current} onGo={go} />
              </NavigationMenuItem>
              <NavigationMenuItem>
                <p className="px-3 pb-1 font-medium text-muted-foreground text-xs">More</p>
                <PageLinks current={current} links={[prices, ...orderPages]} onGo={go} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu14() {
  const [current, setCurrent] = useState(prices.title);
  const page = pages.find(({ title }) => title === current);

  return (
    <Card className="w-full max-w-82">
      <div className="flex h-14 items-center gap-3 border-b px-3 max-sm:ps-5">
        <p className="font-bold text-base sm:hidden">Buying</p>
        <MainMenu current={current} onGo={setCurrent} />
        <PhoneMenu current={current} onGo={setCurrent} />
      </div>
      <div aria-live="polite" className="m-4 h-48 rounded-lg bg-muted px-4 py-5">
        <p className="font-bold text-xl">{page?.title}</p>
        <p className="text-muted-foreground text-sm">{page?.note}</p>
      </div>
    </Card>
  );
}
