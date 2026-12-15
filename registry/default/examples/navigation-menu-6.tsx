import { LaptopIcon, NetworkIcon, ServerIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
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

const kinds = [
  { name: 'Servers', note: '1U to 4U, from €3,420', href: '#servers', Icon: ServerIcon },
  { name: 'Networks', note: 'Switches and firewalls', href: '#networks', Icon: NetworkIcon },
  { name: 'Laptops', note: 'Ready for a new starter', href: '#laptops', Icon: LaptopIcon },
];

const fans = [52, 86, 120];

const ServerDrawing = () => (
  <svg
    aria-hidden="true"
    className="w-full fill-background stroke-foreground/24"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 196 132"
  >
    <path d="M18-2h8v134h-8zM170-2h8v134h-8z" />
    <path d="M29 8h138v16H29zM29 94h138v16H29zM29 114h138v16H29z" />
    <path
      d="M38 16h44M38 102h44M38 122h44M152 16h6M152 102h6M152 122h6"
      fill="none"
      strokeWidth="2"
    />
    <g className="stroke-primary">
      <path className="fill-primary/8" d="M29 29h138v60H29z" />
      {fans.map((x) => (
        <g key={x}>
          <circle cx={x} cy="59" r="14" />
          <circle className="fill-primary stroke-none" cx={x} cy="59" r="3" />
        </g>
      ))}
      <path d="M146 46h10M146 54h10M146 62h10M146 70h10" strokeWidth="2" />
    </g>
  </svg>
);

const ProductsPanel = () => (
  <div className="grid w-[calc(100vw-2rem)] gap-1.5 p-0.5 sm:w-110 sm:grid-cols-[12.25rem_minmax(0,1fr)]">
    <NavigationMenuLink
      className="flex flex-col justify-between gap-2 overflow-hidden bg-muted p-0"
      href="#gpu-server"
    >
      <ServerDrawing />
      <span className="px-3 pb-2.5">
        <span className="block font-medium text-sm leading-5">GPU server, 4U</span>
        <span className="block text-muted-foreground text-xs leading-4">New, €38,000</span>
      </span>
    </NavigationMenuLink>
    <ul>
      {kinds.map(({ name, note, href, Icon }) => (
        <li key={href}>
          <NavigationMenuLink className="flex h-16 items-center gap-3 py-0" href={href}>
            <Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
            <span>
              <span className="block font-medium text-sm leading-5">{name}</span>
              <span className="block text-muted-foreground text-xs leading-4">{note}</span>
            </span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  </div>
);

const ShopMenu = () => (
  <NavigationMenu aria-label="Shop" className="@max-xl:order-last @max-xl:basis-full">
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger className="text-sm @max-xl:px-2">
          Products
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ProductsPanel />
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink
          className={navigationMenuTriggerStyle('text-sm @max-xl:px-2')}
          href="#prices"
        >
          Prices
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink
          className={navigationMenuTriggerStyle('text-sm @max-xl:px-2')}
          href="#support"
        >
          Support
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuPopup />
  </NavigationMenu>
);

type ProductProps = { name: string; part: string; price: string; children: ReactNode };

const Product = ({ name, part, price, children }: ProductProps) => (
  <li className="flex min-w-0 flex-1 flex-col gap-3">
    <div className="flex h-52 items-center justify-center rounded-xl bg-muted p-4 @max-xl:h-28">
      <svg
        aria-hidden="true"
        className="w-32 max-w-full fill-background stroke-foreground/24"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 128 88"
      >
        {children}
      </svg>
    </div>
    <div className="px-0.5">
      <p className="flex flex-wrap justify-between gap-x-2 font-medium text-sm leading-5">
        {name}
        <span className="tabular-nums">{price}</span>
      </p>
      <p className="text-muted-foreground text-xs leading-4">{part}</p>
    </div>
  </li>
);

export function NavigationMenu6() {
  return (
    <Card className="@container w-full max-w-2xl">
      <div className="flex flex-wrap items-center gap-y-1 px-5 py-3 @max-xl:px-3">
        <p className="font-bold text-base @xl:w-50 @max-xl:me-auto @max-xl:ps-2">Shop</p>
        <ShopMenu />
        <Button className="@xl:ms-auto" variant="outline">
          Sign in
        </Button>
      </div>
      <div className="flex gap-4 px-5 pt-6 pb-8 @max-xl:flex-col">
        <div className="flex shrink-0 flex-col gap-2 @xl:w-46">
          <p className="max-w-40 font-bold text-2xl leading-7">New in stock this week</p>
          <p className="max-w-40 text-muted-foreground text-sm">
            Order by 15:00 and it leaves today.
          </p>
        </div>
        <ul className="flex flex-1 gap-4">
          <Product name="Laptop, 14 inch" part="LT-140" price="€1,140">
            <path d="M24 8h80a4 4 0 0 1 4 4v56H20V12a4 4 0 0 1 4-4zM28 16h72v44H28zM8 68h112l-5 10H13z" />
          </Product>
          <Product name="Docking station" part="DK-040" price="€95">
            <path d="M18 34h92a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6zM24 66h14v6H24zM90 66h14v6H90z" />
            <path d="M24 46h14v8H24zM46 46h14v8H46zM68 47h10v6H68zM86 47h10v6H86zM106 50h.01" />
          </Product>
        </ul>
      </div>
    </Card>
  );
}
