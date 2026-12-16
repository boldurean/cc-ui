'use client';

import { ChevronsUpDownIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const sites = {
  Dublin: { waiting: 4, moving: 9, arrived: 5 },
  Cork: { waiting: 1, moving: 3, arrived: 2 },
  Leeds: { waiting: 1, moving: 2, arrived: 1 },
  Bristol: { waiting: 0, moving: 1, arrived: 1 },
};

type Site = keyof typeof sites;

const siteNames: Site[] = ['Dublin', 'Cork', 'Leeds', 'Bristol'];

const facts = [
  { id: 'waiting', name: 'To approve' },
  { id: 'moving', name: 'On their way' },
  { id: 'arrived', name: 'Arrived today' },
] as const;

const ordersOf = (site: Site) => facts.reduce((sum, { id }) => sum + sites[site][id], 0);

type SiteProps = { site: Site; onPick: (site: Site) => void };

const SiteMenu = ({ site, onPick }: SiteProps) => (
  <Menu>
    <MenuTrigger
      aria-label="Change the site"
      render={<Button size="icon-xs" variant="secondary" />}
    >
      <ChevronsUpDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="start" className="min-w-60">
      <MenuRadioGroup onValueChange={onPick} value={site}>
        {siteNames.map((name) => (
          <MenuRadioItem className="pe-2" closeOnClick key={name} value={name}>
            <span className="flex justify-between gap-4">
              {name}
              <span className="text-muted-foreground tabular-nums">{ordersOf(name)} orders</span>
            </span>
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuItem>
        <PlusIcon aria-hidden="true" />
        Add a site
      </MenuItem>
    </MenuPopup>
  </Menu>
);

const Path = (props: SiteProps) => (
  <Breadcrumb className="flex min-h-12 items-center px-4 py-2">
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#sites">Sites</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href={`#${props.site}`}>{props.site}</BreadcrumbLink>
        <SiteMenu {...props} />
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Orders</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

export function Breadcrumb5() {
  const [site, setSite] = useState<Site>('Dublin');

  return (
    <div className="w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <Path onPick={setSite} site={site} />
      <div className="flex items-center justify-between gap-4 border-t px-4 py-4">
        <p className="font-bold font-heading text-xl leading-7">Orders</p>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {ordersOf(site)} in {site}
        </p>
      </div>
      <dl className="text-sm leading-5">
        {facts.map(({ id, name }) => (
          <div className="flex justify-between gap-4 border-t px-4 py-3.5" key={id}>
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="font-medium tabular-nums">{sites[site][id]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
