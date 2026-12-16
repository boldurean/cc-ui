'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroup, RadioPrimitive } from '@/registry/default/ui/radio-group';

const colors = { success: 'bg-success', warning: 'bg-warning', error: 'bg-destructive' } as const;

type Tone = keyof typeof colors;
type Site = {
  name: string;
  racks: number;
  state: string;
  tone: Tone;
  marked: number[];
  news: string;
  since: string;
};

const sites: Site[] = [
  {
    name: 'Dublin',
    racks: 8,
    state: 'Healthy',
    tone: 'success',
    marked: [],
    news: 'All 8 racks in Dublin answer',
    since: 'No alerts in 24 hours',
  },
  {
    name: 'Cork',
    racks: 4,
    state: '2 alerts',
    tone: 'warning',
    marked: [10, 18],
    news: 'Rack B1 in Cork ran warm',
    since: 'At 00:20 and at 08:40',
  },
  {
    name: 'Bristol',
    racks: 6,
    state: 'Healthy',
    tone: 'success',
    marked: [],
    news: 'All 6 racks in Bristol answer',
    since: 'No alerts in 24 hours',
  },
  {
    name: 'Leeds',
    racks: 5,
    state: '1 rack offline',
    tone: 'error',
    marked: [23, 24],
    news: 'Rack D2 in Leeds is silent',
    since: 'Since 13:20, about 1 hour',
  },
];

// One bar per hour. The last one is the hour that runs now, from 14:00.
const hours = Array.from({ length: 24 }, (_, hour) => hour + 1);

const StateBadge = ({ state, tone }: Site) => (
  <Badge className="gap-1.5 ps-1.5 tabular-nums" variant={tone}>
    <span aria-hidden="true" className={`size-1.5 rounded-full ${colors[tone]}`} />
    {state}
  </Badge>
);

const SiteCard = ({ site }: { site: Site }) => (
  <RadioPrimitive.Root
    className="flex cursor-pointer flex-col gap-3.5 px-3.5 py-3 text-start outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-checked:border-primary"
    render={<FramePanel />}
    value={site.name}
  >
    <span className="flex items-center justify-between gap-2 @max-sm:flex-col @max-sm:items-start @max-sm:gap-1">
      <span className="font-semibold text-sm leading-5">{site.name}</span>
      <StateBadge {...site} />
    </span>
    <span aria-hidden="true" className="flex h-6 justify-between">
      {hours.map((hour) => (
        <span
          className={`w-1 rounded-full @max-sm:w-0.75 ${site.marked.includes(hour) ? colors[site.tone] : 'bg-foreground/12'}`}
          key={hour}
        />
      ))}
    </span>
    <span className="text-muted-foreground text-xs leading-4">{site.racks} racks</span>
  </RadioPrimitive.Root>
);

export function Badge27() {
  const [picked, setPicked] = useState('Leeds');
  const site = sites.find(({ name }) => name === picked);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle id="site-states">Sites</FrameTitle>
        <p className="text-muted-foreground text-sm">Last 24 hours</p>
      </FrameHeader>
      <RadioGroup
        aria-labelledby="site-states"
        className="grid grid-cols-2 gap-1 @max-2xs:grid-cols-1"
        onValueChange={setPicked}
        value={picked}
      >
        {sites.map((row) => (
          <SiteCard key={row.name} site={row} />
        ))}
      </RadioGroup>
      <FramePanel className="mt-1 flex items-center justify-between gap-3 px-3.5 py-3 @max-sm:flex-col @max-sm:items-stretch">
        <div aria-live="polite">
          <p className="font-medium text-sm leading-5">{site?.news}</p>
          <p className="text-muted-foreground text-xs tabular-nums leading-4">{site?.since}</p>
        </div>
        <Button variant="outline">Open {picked}</Button>
      </FramePanel>
    </Frame>
  );
}
