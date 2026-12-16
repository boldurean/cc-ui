'use client';

import { MenuIcon, SearchIcon } from 'lucide-react';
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

type PageLink = { title: string; note: string; href: string };
type Group = { name: string; links: PageLink[] };

const stockGroups: Group[] = [
  {
    name: 'Find it',
    links: [
      { title: 'All equipment', note: 'Servers, networks, laptops', href: '#equipment' },
      { title: 'Order soon', note: 'What runs out this month', href: '#order-soon' },
      { title: 'Racks and shelves', note: 'Where each thing stands', href: '#racks' },
    ],
  },
  {
    name: 'Look after it',
    links: [
      { title: 'Counts', note: 'Check a shelf against the list', href: '#counts' },
      { title: 'Licenses and support', note: 'What ends, and when', href: '#licenses' },
      { title: 'Old devices', note: 'Take them back and wipe them', href: '#old-devices' },
    ],
  },
];

const orderGroups: Group[] = [
  {
    name: 'Buy it',
    links: [
      { title: 'New order', note: 'Pick parts and send it off', href: '#new-order' },
      { title: 'Suppliers', note: 'Who we buy from, and prices', href: '#suppliers' },
    ],
  },
  {
    name: 'Follow it',
    links: [
      { title: 'Open orders', note: '18 are on their way', href: '#open-orders' },
      { title: 'To approve', note: 'What waits for your yes', href: '#approve' },
    ],
  },
];

const plainLinks = [
  { title: 'Deliveries', href: '#deliveries' },
  { title: 'People', href: '#people' },
];

const phoneSections = [
  { name: 'Stock', links: stockGroups.flatMap(({ links }) => links) },
  { name: 'Orders', links: orderGroups.flatMap(({ links }) => links) },
  { name: 'More', links: plainLinks },
];

const facts = [
  { name: 'Rack space', value: '72%' },
  { name: 'Power', value: '61%' },
  { name: 'Server room', value: '22 °C' },
];

const LinkGroup = ({ name, links }: Group) => (
  <div>
    <p className="px-2.5 pt-2 pb-1 font-medium text-muted-foreground text-xs leading-4">{name}</p>
    <ul aria-label={name}>
      {links.map(({ title, note, href }) => (
        <li key={href}>
          <NavigationMenuLink className="px-2.5" href={href}>
            <span className="block font-medium text-sm leading-5">{title}</span>
            <span className="block text-muted-foreground text-xs leading-4">{note}</span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  </div>
);

const GroupMenu = ({ name, groups }: { name: string; groups: Group[] }) => (
  <NavigationMenuItem>
    <NavigationMenuTrigger className="text-sm">
      {name}
      <NavigationMenuIcon />
    </NavigationMenuTrigger>
    <NavigationMenuContent>
      <div className="grid w-125 grid-cols-2 gap-x-1">
        {groups.map((group) => (
          <LinkGroup key={group.name} {...group} />
        ))}
      </div>
    </NavigationMenuContent>
  </NavigationMenuItem>
);

const MainMenu = () => (
  <NavigationMenu aria-label="Main" className="@max-xl:hidden">
    <NavigationMenuList>
      <GroupMenu groups={stockGroups} name="Stock" />
      <GroupMenu groups={orderGroups} name="Orders" />
      {plainLinks.map(({ title, href }) => (
        <NavigationMenuItem key={href}>
          <NavigationMenuLink className={navigationMenuTriggerStyle('text-sm')} href={href}>
            {title}
          </NavigationMenuLink>
        </NavigationMenuItem>
      ))}
    </NavigationMenuList>
    <NavigationMenuPopup />
  </NavigationMenu>
);

// On a narrow card one button holds every link of the bar.
const PhoneMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <Drawer onOpenChange={setOpen} open={open}>
      <DrawerTrigger
        render={<Button aria-label="Menu" className="@xl:hidden" size="icon" variant="ghost" />}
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
                  <ul aria-label={name}>
                    {links.map(({ title, href }) => (
                      <li key={href}>
                        <NavigationMenuLink href={href} onClick={() => setOpen(false)}>
                          {title}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu5() {
  return (
    <Card className="@container w-full max-w-2xl">
      <div className="flex items-center gap-x-3 border-b px-5 py-3 @max-xl:gap-x-2 @max-xl:px-3">
        <p className="me-auto font-bold text-base @xl:me-2 @max-xl:ps-2">Equipment</p>
        <MainMenu />
        <Button aria-label="Search" className="@xl:ms-auto" size="icon" variant="ghost">
          <SearchIcon aria-hidden="true" />
        </Button>
        <Avatar className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
            <span aria-hidden="true">VB</span>
            <span className="sr-only">Vasilii Boldurean</span>
          </AvatarFallback>
        </Avatar>
        <PhoneMenu />
      </div>
      <div className="flex flex-col gap-5 p-4">
        <div className="h-48 rounded-lg bg-muted px-4 py-5 @max-xl:h-32">
          <p className="font-bold text-2xl">Dublin</p>
          <p className="text-muted-foreground text-sm">18 orders</p>
        </div>
        <dl className="grid grid-cols-3 divide-x pb-3">
          {facts.map(({ name, value }) => (
            <div className="px-5 first:ps-1 @max-xl:px-3" key={name}>
              <dt className="truncate text-muted-foreground text-xs">{name}</dt>
              <dd className="font-bold text-xl tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}
