'use client';

import { HeadsetIcon, ShoppingCartIcon, WrenchIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

type Group = { name: string; mark?: ReactNode; tickets: readonly string[]; total: number };

const cameToday = ['Warm aisle', 'Two disks', 'Loud fan', 'New switch', 'Price check'];

const Mark = ({ className, children }: { className: string; children: ReactNode }) => (
  <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
    <AvatarFallback className={`text-[.625rem] ${className}`}>{children}</AvatarFallback>
  </Avatar>
);

const cobalt = 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300';
const iris = 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300';
const azure = 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300';
const gray = 'bg-muted text-muted-foreground [&_svg]:size-3.5';

const mine: readonly Group[] = [
  { name: 'Today', tickets: ['Warm aisle'], total: 1 },
  { name: 'Yesterday', tickets: ['Door badge'], total: 1 },
  { name: 'Last week', tickets: ['Rack plan', 'Slow backup'], total: 2 },
];

const team: readonly Group[] = [
  {
    name: 'You',
    mark: <Mark className={cobalt}>VB</Mark>,
    tickets: ['Rack plan', 'Slow backup', 'Door badge', 'Warm aisle'],
    total: 4,
  },
  {
    name: 'Michael Lever',
    mark: <Mark className={iris}>ML</Mark>,
    tickets: ['Password', 'New laptop', 'No network', 'Two disks'],
    total: 4,
  },
  {
    name: 'Anthony Quane',
    mark: <Mark className={azure}>AQ</Mark>,
    tickets: ['Lost charger', 'Printer', 'Loud fan'],
    total: 3,
  },
];

const all: readonly Group[] = [
  {
    name: 'Service desk',
    mark: (
      <Mark className={gray}>
        <HeadsetIcon />
      </Mark>
    ),
    tickets: ['Warm aisle', 'Two disks', 'Loud fan'],
    total: 11,
  },
  {
    name: 'Field engineers',
    mark: (
      <Mark className={gray}>
        <WrenchIcon />
      </Mark>
    ),
    tickets: ['Cable tray', 'Old server', 'New switch'],
    total: 12,
  },
  {
    name: 'Purchasing',
    mark: (
      <Mark className={gray}>
        <ShoppingCartIcon />
      </Mark>
    ),
    tickets: ['Late order', 'New quote', 'Price check'],
    total: 8,
  },
];

const views = {
  mine: { name: 'Mine', groups: mine },
  team: { name: 'Team', groups: team },
  all: { name: 'All', groups: all },
};

type View = keyof typeof views;

const countOf = (groups: readonly Group[]) => groups.reduce((sum, { total }) => sum + total, 0);

const ViewControl = ({ view, onChange }: { view: View; onChange: (view: View) => void }) => (
  <SegmentedControl
    aria-label="Whose tickets"
    className="@max-sm:w-full"
    render={<RadioGroupPrimitive onValueChange={(value) => onChange(value as View)} value={view} />}
    size="sm"
  >
    {Object.entries(views).map(([id, { name, groups }]) => (
      <SegmentedControlItem
        className="@max-sm:flex-1 @max-xs:gap-1 @max-xs:px-1 @max-xs:text-sm"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {name}
        <Badge variant="secondary">{countOf(groups)}</Badge>
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

const Ticket = ({ name }: { name: string }) => {
  const fresh = cameToday.includes(name);

  return (
    <li
      className={`rounded-md px-2 ${fresh ? 'bg-primary/6 font-medium text-primary dark:bg-primary/24' : 'bg-muted'}`}
    >
      {name}
      {fresh && <span className="sr-only">, came in today</span>}
    </li>
  );
};

const GroupRow = ({ name, mark, tickets, total }: Group) => {
  const more = total - tickets.length;

  return (
    <li className="flex items-center gap-x-3 gap-y-2 border-t px-4 py-3 text-sm first:border-t-0 @max-xl:flex-wrap">
      <p className="flex min-h-8 w-36 items-center gap-2.5 font-medium @max-xl:min-h-7 @max-xl:flex-1">
        {mark}
        {name}
      </p>
      <ul
        aria-label={`Tickets, ${name}`}
        className="grid flex-1 grid-cols-4 gap-1.5 whitespace-nowrap text-[.8125rem] leading-8 @max-xl:order-last @max-xl:min-h-15.5 @max-xl:basis-full @max-xl:grid-cols-2 @max-xl:content-start @max-xl:leading-7"
      >
        {tickets.map((ticket) => (
          <Ticket key={ticket} name={ticket} />
        ))}
        {more > 0 && <li className="px-2 text-muted-foreground">{more} more</li>}
      </ul>
      <p className="w-5 text-end text-muted-foreground tabular-nums">
        {total}
        <span className="sr-only"> open</span>
      </p>
    </li>
  );
};

export function SegmentedControl12() {
  const [view, setView] = useState<View>('team');
  const { groups } = views[view];
  const fresh = groups
    .flatMap(({ tickets }) => tickets)
    .filter((ticket) => cameToday.includes(ticket)).length;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2 @max-sm:h-auto @max-sm:flex-col @max-sm:items-start @max-sm:px-3 @max-sm:py-2.5">
        <FrameTitle className="@max-sm:ps-1">Open tickets</FrameTitle>
        <ViewControl onChange={setView} view={view} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul aria-label="Open tickets">
          {groups.map((group) => (
            <GroupRow {...group} key={group.name} />
          ))}
        </ul>
        <p
          aria-live="polite"
          className="flex items-center gap-2 border-t px-4 py-3 text-muted-foreground text-sm"
        >
          <span aria-hidden="true" className="size-2.5 rounded-[.1875rem] bg-primary" />
          {fresh} came in today
        </p>
      </FramePanel>
    </Frame>
  );
}
