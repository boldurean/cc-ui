'use client';

import { ChevronRightIcon, MenuIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/registry/default/ui/navigation-menu';

type Page = { title: string; note: string; count?: number };
type Section = { title: string; pages: Page[] };

const sections: Section[] = [
  {
    title: 'Stock',
    pages: [
      { title: 'All equipment', note: 'Servers, networks, laptops' },
      { title: 'Order soon', note: 'What runs out this month', count: 186 },
      { title: 'Counts', note: 'Check a shelf against the list' },
      { title: 'Racks and shelves', note: 'Where each thing stands' },
    ],
  },
  {
    title: 'Orders',
    pages: [
      { title: 'Open orders', note: 'What is on its way', count: 18 },
      { title: 'To approve', note: 'What waits for your yes', count: 2 },
      { title: 'Suppliers', note: 'Who we buy from' },
    ],
  },
  {
    title: 'Deliveries',
    pages: [
      { title: 'This week', note: 'What comes, and when', count: 4 },
      { title: 'Returns', note: 'What goes back' },
    ],
  },
];

const people: Page = { title: 'People', note: 'Who works at the site' };

const pages = [...sections.flatMap((section) => section.pages), people];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

const rowClass =
  'flex w-full items-center justify-between rounded-lg px-2 py-0 font-medium text-base outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring sm:text-base h-10.5';

type PageLinksProps = { section: Section; current: string; onGo: (title: string) => void };

const PageLinks = ({ section, current, onGo }: PageLinksProps) => (
  <ul className="mb-1.5 ml-3 border-s ps-2">
    {section.pages.map(({ title, count }) => (
      <li key={title}>
        <NavigationMenuLink
          active={title === current}
          className="flex h-9.5 items-center justify-between px-2.5 py-0 text-muted-foreground text-sm data-active:bg-accent data-active:font-medium data-active:text-foreground"
          href={addressOf(title)}
          onClick={() => onGo(title)}
        >
          {title}
          <span className="font-normal text-muted-foreground tabular-nums">{count}</span>
        </NavigationMenuLink>
      </li>
    ))}
  </ul>
);

const PhoneMenu = ({ current, onGo }: Omit<PageLinksProps, 'section'>) => {
  const home = sections.find((section) => section.pages.some(({ title }) => title === current));
  const [opened, setOpened] = useState(home?.title);

  return (
    <NavigationMenu aria-label="Equipment" className="px-2 py-1.5" orientation="vertical">
      <NavigationMenuList className="gap-0">
        {sections.map((section) => (
          <NavigationMenuItem key={section.title}>
            <Collapsible
              onOpenChange={(open) => setOpened(open ? section.title : undefined)}
              open={opened === section.title}
            >
              <CollapsibleTrigger className={`group ${rowClass}`}>
                {section.title}
                <ChevronRightIcon
                  aria-hidden="true"
                  className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none"
                />
              </CollapsibleTrigger>
              <CollapsiblePanel>
                <PageLinks current={current} onGo={onGo} section={section} />
              </CollapsiblePanel>
            </Collapsible>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink
            active={current === people.title}
            className={`${rowClass} data-active:bg-accent data-active:text-foreground`}
            href={addressOf(people.title)}
            onClick={() => onGo(people.title)}
          >
            {people.title}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export function NavigationMenu4() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('Order soon');
  const page = pages.find(({ title }) => title === current);

  const go = (title: string) => {
    setCurrent(title);
    setOpen(false);
  };

  return (
    <div className="w-full max-w-82 rounded-3xl border bg-muted p-1.75">
      <div className="flex min-h-100 flex-col overflow-hidden rounded-xl bg-background">
        <div className="flex h-13 items-center justify-between border-b ps-4 pe-2.5">
          <p className="font-bold text-base">Equipment</p>
          <Button
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            size="icon"
            variant={open ? 'secondary' : 'ghost'}
          >
            {open ? <XIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
          </Button>
        </div>
        {open ? (
          <PhoneMenu current={current} onGo={go} />
        ) : (
          <div className="m-1 flex-1 rounded-lg bg-muted p-4">
            <p className="font-bold text-xl">{page?.title}</p>
            <p className="text-muted-foreground text-sm">{page?.note}</p>
            {page?.count !== undefined && (
              <p className="mt-4 font-bold text-3xl tabular-nums">{page.count}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
