'use client';

import { useState } from 'react';
import { Card } from '@/registry/default/ui/card';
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

type LinksProps = { current: string; onGo: (title: string) => void };

const pages = [
  { title: 'Home', note: 'Dublin, 18 orders on their way' },
  { title: 'Orders', note: '18 are on their way' },
  { title: 'Stock', note: '1,284 parts in Dublin' },
  { title: 'Tickets', note: '11 are open' },
  { title: 'Suppliers', note: 'Who we buy from' },
  { title: 'Reports', note: 'Numbers of the last 30 days' },
];

// The same six pages twice. What finds no room in the bar stands on top of More.
const bars = [
  {
    id: 'wide',
    className: '@max-sm:hidden',
    shown: ['Home', 'Orders', 'Stock', 'Tickets'],
    folded: [{ id: 'more', titles: ['Suppliers', 'Reports'] }],
  },
  {
    id: 'narrow',
    className: '@sm:hidden',
    shown: ['Home', 'Stock'],
    folded: [
      { id: 'from-bar', titles: ['Orders', 'Tickets'] },
      { id: 'more', titles: ['Suppliers', 'Reports'] },
    ],
  },
];

type Bar = (typeof bars)[number];

const addressOf = (title: string) => `#${title.toLowerCase()}`;

// More takes the color of the current page when that page is inside it.
const holds = (folded: Bar['folded'], current: string) =>
  folded.some(({ titles }) => titles.includes(current));

const MoreLinks = ({ folded, current, onGo }: LinksProps & Pick<Bar, 'folded'>) =>
  folded.map(({ id, titles }) => (
    <ul className="mt-1 border-t pt-1 first:mt-0 first:border-t-0 first:pt-0" key={id}>
      {titles.map((title) => (
        <li key={title}>
          <NavigationMenuLink
            active={title === current}
            className="flex h-9 items-center py-0"
            closeOnClick
            href={addressOf(title)}
            onClick={() => onGo(title)}
          >
            {title}
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  ));

type MainMenuProps = LinksProps & Omit<Bar, 'id'> & { name: string };

const MainMenu = ({ name, className, shown, folded, current, onGo }: MainMenuProps) => (
  <NavigationMenu aria-label={name} className={className}>
    <NavigationMenuList>
      {shown.map((title) => (
        <NavigationMenuItem key={title}>
          <NavigationMenuLink
            active={title === current}
            className={navigationMenuTriggerStyle('text-sm')}
            href={addressOf(title)}
            onClick={() => onGo(title)}
          >
            {title}
          </NavigationMenuLink>
        </NavigationMenuItem>
      ))}
      <NavigationMenuItem>
        <NavigationMenuTrigger
          className={holds(folded, current) ? 'pe-2 text-primary text-sm' : 'pe-2 text-sm'}
        >
          More
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <div className="w-38">
            <MoreLinks current={current} folded={folded} onGo={onGo} />
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuPopup align="end" />
  </NavigationMenu>
);

type SiteProps = LinksProps & { name: string; className?: string };

const Site = ({ name, className, current, onGo }: SiteProps) => {
  const page = pages.find(({ title }) => title === current);

  return (
    <Card className={className}>
      <div className="@container">
        <div className="flex h-14 items-center border-b px-3">
          {bars.map(({ id, ...bar }) => (
            <MainMenu key={id} {...bar} current={current} name={name} onGo={onGo} />
          ))}
        </div>
      </div>
      <div aria-live="polite" className="m-4 h-48 rounded-lg bg-muted px-4 py-5">
        <p className="font-bold text-xl">{page?.title}</p>
        <p className="text-muted-foreground text-sm">{page?.note}</p>
      </div>
    </Card>
  );
};

export function NavigationMenu12() {
  const [current, setCurrent] = useState('Stock');

  return (
    <div className="@container w-full max-w-2xl">
      <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_16.5rem]">
        <Site current={current} name="Main" onGo={setCurrent} />
        <Site className="@max-2xl:hidden" current={current} name="Main, narrow" onGo={setCurrent} />
      </div>
    </div>
  );
}
