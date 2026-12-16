'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Slider } from '@/registry/default/ui/slider';

const line = 10;
const mostPerSite = 5;
const firstSites = [
  { name: 'Dublin', speed: 4 },
  { name: 'Leeds', speed: 3 },
  { name: 'Bristol', speed: 1 },
  { name: 'Cork', speed: 1 },
];

type SiteProps = { name: string; speed: number; onChange: (speed: number) => void };

// The name of the site people work on turns black.
const Site = ({ name, speed, onChange }: SiteProps) => (
  <li className="group flex min-w-0 flex-col items-center gap-3">
    <p className="font-bold text-xl leading-7 tabular-nums">{speed}</p>
    <Slider
      className="h-44"
      format={{ style: 'unit', unit: 'gigabit-per-second' }}
      getAriaLabel={() => `Speed for ${name}`}
      largeStep={2}
      locale="en"
      max={mostPerSite}
      onValueChange={(value) => onChange(Number(value))}
      orientation="vertical"
      value={speed}
    />
    <p className="text-muted-foreground text-sm leading-5 group-focus-within:text-foreground">
      {name}
    </p>
  </li>
);

export function Slider35() {
  const [sites, setSites] = useState(firstSites);
  const [saved, setSaved] = useState<typeof firstSites>();
  const shared = sites.reduce((sum, { speed }) => sum + speed, 0);
  const left = line - shared;

  // A site can only take what is left, so the sum never goes over the line.
  const give = (name: string, wanted: number) =>
    setSites(
      sites.map((site) =>
        site.name === name ? { ...site, speed: Math.min(wanted, site.speed + left) } : site
      )
    );

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Line to the sites</CardTitle>
        <CardDescription>{line} Gbit/s from Northlink</CardDescription>
        <CardAction aria-live="polite">
          <Badge variant={left > 0 ? 'warning' : 'success'}>
            {left > 0 ? `${left} left` : 'All shared'}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="pt-4!">
        <ul className="grid grid-cols-4">
          {sites.map(({ name, speed }) => (
            <Site key={name} name={name} onChange={(wanted) => give(name, wanted)} speed={speed} />
          ))}
        </ul>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          {saved === sites ? 'Saved' : `${shared} of ${line} shared`}
        </CardDescription>
        <Button onClick={() => setSaved(sites)}>Save</Button>
      </CardFooter>
    </Card>
  );
}
