'use client';

import { MapPinIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

// How many tickets are open at each site.
const sites = { Dublin: 4, Leeds: 3, Bristol: 0, Cork: 2 };

type Site = keyof typeof sites;

const siteNames = Object.keys(sites) as Site[];

const ticketsAt = (site: Site) => {
  const count = sites[site];
  if (count === 0) return 'No open tickets here';
  return `${count} open ${count === 1 ? 'ticket' : 'tickets'} here`;
};

const SiteList = ({ site, onPick }: { site: Site; onPick: (site: Site) => void }) => (
  <RadioGroup
    aria-label="Where do you work today?"
    className="gap-0 divide-y overflow-hidden rounded-xl border"
    onValueChange={(value) => onPick(value as Site)}
    value={site}
  >
    {siteNames.map((name) => (
      <Label
        className="h-12 gap-3 px-3.5 text-sm has-data-checked:bg-primary/4 dark:has-data-checked:bg-primary/16"
        key={name}
      >
        <Radio value={name} />
        <span className="flex-1">{name}</span>
        <span className="font-normal text-muted-foreground tabular-nums">
          {sites[name] === 0 ? 'None' : sites[name]} open
        </span>
      </Label>
    ))}
  </RadioGroup>
);

export function Drawer27() {
  const [site, setSite] = useState<Site>('Leeds');
  const [picked, setPicked] = useState<Site>(site);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Each time it opens, the list starts at the site people work at. */}
      <Drawer onOpenChange={(open) => setPicked(open ? site : picked)}>
        <DrawerTrigger render={<Button variant="outline" />}>
          <MapPinIcon aria-hidden="true" />
          Site: {site}
        </DrawerTrigger>
        <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar variant="inset">
          <DrawerHeader>
            <DrawerTitle>Where do you work today?</DrawerTitle>
            <DrawerDescription>You see the stock and the tickets of one site.</DrawerDescription>
          </DrawerHeader>
          <DrawerPanel>
            <SiteList onPick={setPicked} site={picked} />
          </DrawerPanel>
          <DrawerFooter className="flex-row *:flex-1" variant="bare">
            <DrawerClose render={<Button size="lg" variant="outline" />}>Cancel</DrawerClose>
            <DrawerClose onClick={() => setSite(picked)} render={<Button size="lg" />}>
              Work in {picked}
            </DrawerClose>
          </DrawerFooter>
        </DrawerPopup>
      </Drawer>
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {ticketsAt(site)}
      </p>
    </div>
  );
}
