'use client';

import { ActivityIcon, BookOpenIcon, MenuIcon, MessageSquareIcon, PhoneIcon } from 'lucide-react';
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

const helpPages = [
  { title: 'Read the guide', note: 'Answers to the usual questions', Icon: BookOpenIcon },
  { title: 'Status of the network', note: 'All four sites are running', Icon: ActivityIcon },
  { title: 'Open a ticket', note: 'For anything that needs a fix', Icon: MessageSquareIcon },
];

const desk: Page = { title: 'Call the service desk', note: 'Michael Lever, Anthony Quane' };

const deskPeople = [
  {
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
];

const stockPages: Page[] = [
  { title: 'All equipment', note: 'Servers, networks, laptops' },
  { title: 'Order soon', note: 'What runs out this month' },
  { title: 'Racks and shelves', note: 'Where each thing stands' },
];

const orders: Page = { title: 'Orders', note: '18 are on their way' };

const pages: Page[] = [...helpPages, desk, ...stockPages, orders];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

const TwoLines = ({ title, note }: Page) => (
  <span className="min-w-0 flex-1">
    <span className="block font-medium leading-5">{title}</span>
    <span className="block text-muted-foreground text-xs leading-4">{note}</span>
  </span>
);

const HelpLinks = ({ current, onGo }: LinksProps) => (
  <ul aria-label="Help">
    {helpPages.map(({ title, note, Icon }) => (
      <li key={title}>
        <NavigationMenuLink
          active={title === current}
          className="flex items-center gap-3"
          closeOnClick
          href={addressOf(title)}
          onClick={() => onGo(title)}
        >
          <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <TwoLines note={note} title={title} />
        </NavigationMenuLink>
      </li>
    ))}
    <li className="mt-1 border-t pt-1">
      <NavigationMenuLink
        active={desk.title === current}
        className="flex items-center gap-3 py-2.5"
        closeOnClick
        href={addressOf(desk.title)}
        onClick={() => onGo(desk.title)}
      >
        <span aria-hidden="true" className="flex shrink-0 gap-1">
          {deskPeople.map(({ initials, color }) => (
            <Avatar className="[--avatar-size:--spacing(7)]" key={initials}>
              <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
            </Avatar>
          ))}
        </span>
        <TwoLines {...desk} />
        <PhoneIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      </NavigationMenuLink>
    </li>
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

const MainMenu = ({ current, onGo }: LinksProps) => (
  <NavigationMenu aria-label="Main" className="max-sm:hidden">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger className="pe-2">
          Stock
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <div className="w-56">
            <PageLinks current={current} links={stockPages} onGo={onGo} />
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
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

// Help stands alone at the end of the bar, so its panel lines up with the end of its heading.
const HelpMenu = ({ current, onGo }: LinksProps) => (
  <NavigationMenu aria-label="Help" className="ms-auto max-sm:hidden">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger className="pe-2">
          Help
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <div className="w-76">
            <HelpLinks current={current} onGo={onGo} />
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuPopup align="end" />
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
          <DrawerTitle>Equipment</DrawerTitle>
        </DrawerHeader>
        <DrawerPanel>
          <NavigationMenu aria-label="Main" className="-mx-3" orientation="vertical">
            <NavigationMenuList className="gap-4">
              <NavigationMenuItem>
                <PageLinks current={current} links={[...stockPages, orders]} onGo={go} />
              </NavigationMenuItem>
              <NavigationMenuItem>
                <p className="px-3 pb-1 font-medium text-muted-foreground text-xs">Help</p>
                <HelpLinks current={current} onGo={go} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu8() {
  const [current, setCurrent] = useState('Orders');
  const page = pages.find(({ title }) => title === current);

  return (
    <Card className="w-full max-w-md">
      <div className="flex h-14 items-center gap-3 border-b ps-5 pe-3">
        <p className="font-bold text-base">Equipment</p>
        <MainMenu current={current} onGo={setCurrent} />
        <HelpMenu current={current} onGo={setCurrent} />
        <PhoneMenu current={current} onGo={setCurrent} />
      </div>
      <div aria-live="polite" className="m-4 h-52 rounded-lg bg-muted px-4 py-5">
        <p className="font-bold text-xl">{page?.title}</p>
        <p className="text-muted-foreground text-sm">{page?.note}</p>
      </div>
    </Card>
  );
}
