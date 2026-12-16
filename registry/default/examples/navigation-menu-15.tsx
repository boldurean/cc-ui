'use client';

import { MenuIcon, SearchIcon, XIcon } from 'lucide-react';
import { type ComponentProps, useRef, useState } from 'react';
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
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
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
import { ScrollArea } from '@/registry/default/ui/scroll-area';

type LinksProps = { current: string; onGo: (title: string) => void };
type FinderProps = LinksProps & { query: string; onQuery: (query: string) => void };

const listed = [
  { title: 'All equipment', area: 'Stock' },
  { title: 'Order soon', area: 'Stock' },
  { title: 'Rack servers', area: 'Stock' },
  { title: 'Racks and shelves', area: 'Stock' },
  { title: 'Open orders', area: 'Orders' },
  { title: 'Suppliers', area: 'Orders' },
  { title: 'Power use', area: 'Reports' },
  { title: 'Rack space', area: 'Reports' },
];

const barPages = [
  { title: 'Home', area: 'Dublin' },
  { title: 'Help', area: 'Answers to the usual questions' },
];

const pages = [...listed, ...barPages];

const addressOf = (title: string) => `#${title.toLowerCase().replaceAll(' ', '-')}`;

const findPages = (query: string) =>
  listed.filter(({ title }) => title.toLowerCase().includes(query.trim().toLowerCase()));

const countWords = (count: number) => (count === 1 ? '1 page' : `${count} pages`);

const SearchField = ({ query, onQuery }: Pick<FinderProps, 'query' | 'onQuery'>) => {
  const field = useRef<HTMLInputElement>(null);
  const clear = () => {
    onQuery('');
    field.current?.focus();
  };

  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Find a page"
        autoComplete="off"
        onValueChange={onQuery}
        placeholder="e.g. rack"
        ref={field}
        type="search"
        value={query}
      />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      {query !== '' && (
        <InputGroupAddon align="inline-end">
          <Button aria-label="Clear" onClick={clear} size="icon-xs" variant="ghost">
            <XIcon aria-hidden="true" />
          </Button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};

// The list keeps its height, so the panel stays still while people type.
const PageFinder = ({ query, onQuery, current, onGo }: FinderProps) => {
  const found = findPages(query);

  return (
    <>
      <div className="p-1 pb-2 max-sm:px-3">
        <SearchField onQuery={onQuery} query={query} />
      </div>
      <output className="sr-only">{countWords(found.length)}</output>
      <ScrollArea className="h-45" scrollFade>
        <ul aria-label="Pages">
          {found.map(({ title, area }) => (
            <li key={title}>
              <NavigationMenuLink
                active={title === current}
                className="flex h-9 items-center justify-between gap-3 py-0"
                closeOnClick
                href={addressOf(title)}
                onClick={() => onGo(title)}
              >
                <span className="truncate font-medium">{title}</span>
                <span className="text-muted-foreground text-xs">{area}</span>
              </NavigationMenuLink>
            </li>
          ))}
        </ul>
        {found.length === 0 && (
          <p className="px-3 py-2 text-muted-foreground text-sm">No page with this name</p>
        )}
      </ScrollArea>
    </>
  );
};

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

type MenuChange = NonNullable<ComponentProps<typeof NavigationMenu>['onValueChange']>;

const MainMenu = ({ current, onGo }: LinksProps) => {
  const [query, setQuery] = useState('');

  // While there is a word in the field, the panel stays when the pointer leaves it.
  const keepWhileTyping: MenuChange = (value, details) => {
    if (value === null && query !== '' && details.reason === 'trigger-hover') details.cancel();
  };

  return (
    <NavigationMenu
      aria-label="Main"
      className="max-sm:hidden"
      onOpenChangeComplete={(open) => {
        if (!open) setQuery('');
      }}
      onValueChange={keepWhileTyping}
    >
      <NavigationMenuList>
        <BarLink current={current} onGo={onGo} title="Home" />
        <NavigationMenuItem>
          <NavigationMenuTrigger className="pe-2">
            All pages
            <NavigationMenuIcon />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="w-56">
              <PageFinder current={current} onGo={onGo} onQuery={setQuery} query={query} />
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <BarLink current={current} onGo={onGo} title="Help" />
      </NavigationMenuList>
      <NavigationMenuPopup />
    </NavigationMenu>
  );
};

// On a phone one button holds every link of the bar.
const PhoneMenu = ({ current, onGo }: LinksProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const go = (title: string) => {
    onGo(title);
    setOpen(false);
  };

  return (
    <Drawer
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) setQuery('');
      }}
      open={open}
    >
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
            <NavigationMenuList>
              <NavigationMenuItem>
                <PageFinder current={current} onGo={go} onQuery={setQuery} query={query} />
              </NavigationMenuItem>
              {barPages.map(({ title }) => (
                <NavigationMenuItem key={title}>
                  <NavigationMenuLink
                    active={title === current}
                    className="font-medium"
                    href={addressOf(title)}
                    onClick={() => go(title)}
                  >
                    {title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
};

export function NavigationMenu15() {
  const [current, setCurrent] = useState('Home');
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
        <p className="text-muted-foreground text-sm">{page?.area}</p>
      </div>
    </Card>
  );
}
