'use client';

import { InboxIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const people = {
  AQ: {
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
    name: 'Anthony Quane',
  },
  ML: {
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    name: 'Michael Lever',
  },
};

type Ticket = { title: string; when: string; who: keyof typeof people };
type Site = { name: string; tickets: Ticket[] };

const sites: Site[] = [
  {
    name: 'Dublin',
    tickets: [
      { title: 'Laptop does not start', when: '12 minutes ago', who: 'ML' },
      { title: 'No Wi-Fi in Hall 2', when: '40 minutes ago', who: 'AQ' },
      { title: 'New docking station', when: 'Today, 8:50', who: 'ML' },
      { title: 'Door card is lost', when: 'Yesterday, 17:10', who: 'AQ' },
      { title: 'Monitor stays black', when: 'Yesterday, 14:35', who: 'AQ' },
      { title: 'Headset for a new desk', when: 'Yesterday, 11:20', who: 'ML' },
    ],
  },
  {
    name: 'Leeds',
    tickets: [
      { title: 'New password for email', when: '25 minutes ago', who: 'AQ' },
      { title: 'Phone has no sound', when: 'Today, 9:05', who: 'ML' },
      { title: 'Printer prints in gray', when: 'Yesterday, 15:30', who: 'AQ' },
    ],
  },
  { name: 'Bristol', tickets: [] },
  {
    name: 'Cork',
    tickets: [
      { title: 'Scanner does not pair', when: 'Today, 8:15', who: 'ML' },
      { title: 'Dock charges slowly', when: 'Yesterday, 16:40', who: 'AQ' },
    ],
  },
];

// Four rows fill the panel. With all tickets open the list scrolls, so the frame keeps its size.
const firstRows = 4;

const TicketRow = ({ title, when, who }: Ticket) => (
  <li className="relative flex h-14 items-center gap-3 border-t px-4 first:border-t-0">
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{title}</p>
      <p className="text-muted-foreground text-xs leading-4">{when}</p>
    </div>
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
      <AvatarFallback className={`text-[.5625rem] ${people[who].color}`}>{who}</AvatarFallback>
    </Avatar>
    <span className="sr-only">{people[who].name}</span>
  </li>
);

const NoTickets = ({ name }: { name: string }) => (
  <Empty className="h-full px-4 py-4 md:py-4">
    <EmptyHeader className="max-w-56">
      <EmptyMedia variant="icon">
        <InboxIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle className="font-semibold text-base">No open tickets</EmptyTitle>
      <EmptyDescription>New ones from {name} show up here.</EmptyDescription>
    </EmptyHeader>
  </Empty>
);

const SiteTabs = () => (
  <div className="border-b px-2">
    <TabsList aria-labelledby="open-tickets" size="sm" variant="underline">
      {sites.map(({ name, tickets }) => (
        <TabsTab key={name} value={name}>
          {name}
          {tickets.length > 0 && (
            <Badge size="sm" variant="secondary">
              {tickets.length}
            </Badge>
          )}
        </TabsTab>
      ))}
    </TabsList>
  </div>
);

type SitePanelProps = Site & { all: boolean };

const SitePanel = ({ all, name, tickets }: SitePanelProps) => (
  <TabsPanel className="h-56 flex-none" value={name}>
    {tickets.length === 0 ? (
      <NoTickets name={name} />
    ) : (
      <ScrollArea scrollFade>
        <ul>
          {tickets.slice(0, all ? tickets.length : firstRows).map((ticket) => (
            <TicketRow key={ticket.title} {...ticket} />
          ))}
        </ul>
      </ScrollArea>
    )}
  </TabsPanel>
);

const countOf = (shown: number, total: number) => {
  if (total === 0) return 'Nothing to do';
  return shown === total ? `${total} tickets` : `${shown} of ${total} tickets`;
};

export function Tabs30() {
  const [site, setSite] = useState('Dublin');
  const [all, setAll] = useState(false);
  const total = sites.find(({ name }) => name === site)?.tickets.length ?? 0;
  const open = (name: string) => {
    setSite(name);
    setAll(false);
  };

  return (
    <Frame className="w-full max-w-82">
      <Tabs className="gap-0" onValueChange={(name) => open(String(name))} value={site}>
        <FramePanel className="overflow-hidden p-0">
          <p className="px-4 pt-3.5 pb-1 font-semibold text-sm leading-5" id="open-tickets">
            Open tickets
          </p>
          <SiteTabs />
          {sites.map((entry) => (
            <SitePanel all={all} key={entry.name} {...entry} />
          ))}
        </FramePanel>
      </Tabs>
      <FrameFooter className="flex min-h-12 items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 sm:min-h-11">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {countOf(all ? total : Math.min(total, firstRows), total)}
        </p>
        {total > firstRows && (
          <Button onClick={() => setAll(!all)} variant="ghost">
            {all ? 'Show fewer' : 'Show all'}
          </Button>
        )}
      </FrameFooter>
    </Frame>
  );
}
