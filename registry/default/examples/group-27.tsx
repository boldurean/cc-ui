'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from 'cn';
import { type ReactNode, useState } from 'react';
import { buttonVariants } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Group, GroupSeparator, GroupText } from '@/registry/default/ui/group';
import { Pagination, PaginationLink } from '@/registry/default/ui/pagination';

const titles = [
  'No sound in room 4',
  'Laptop does not charge',
  'Disk almost full on SV-12',
  'New screen for the front desk',
  'Door reader in Hall 1 is slow',
  'Rack A3 runs warm',
  'Password does not work',
  'Uplink to Cork drops out',
  'Replace a worn patch cable',
  'Printer on Floor 1 jams',
  'Switch port 12 is dead',
  'Label printer is offline',
  'New laptop for Floor 2',
  'Loud fan in rack D2',
  'Second screen stays black',
  'Firewall license ends soon',
  'Dock charges too slowly',
  'Red light on disk 3, rack B2',
  'No network in Hall 1',
  'Backup stopped at 03:10',
  'Keyboard misses some keys',
  'Server SV-07 restarts at night',
  'Wireless is weak on Floor 3',
  'Move two desks to Floor 2',
  'Power supply in C1 failed',
  'Camera stays dark in room 2',
  'Time is wrong on SW-210',
  'Shared folder does not open',
  'Backup battery is too old',
  'New badge for the store room',
];

// Ten tickets per round, and the numbers in between are solved by now.
const steps = [0, 2, 3, 5, 6, 7, 9, 10, 12, 13];
const total = 148;
const pageSize = steps.length;
const lastPage = Math.ceil(total / pageSize);

// Stands in for your server, which sends only the tickets of one page.
const ticketsOn = (page: number) => {
  const first = (page - 1) * pageSize;

  return steps.slice(0, total - first).map((step, place) => ({
    id: `TK-${5144 - (page - 1) * 15 - step}`,
    title: titles.at((first + place) % titles.length),
  }));
};

type Ticket = ReturnType<typeof ticketsOn>[number];

const TicketList = ({ tickets }: { tickets: Ticket[] }) => (
  <ul className="relative -mt-px grid auto-cols-fr grid-flow-col grid-rows-5 before:absolute before:inset-y-0 before:start-1/2 before:w-px before:bg-border @max-lg:grid-flow-row @max-lg:grid-rows-10 @max-lg:before:hidden">
    {tickets.map(({ id, title }) => (
      <li
        className="flex h-10 items-center gap-3 border-t px-4 text-sm @max-xs:h-13 @max-xs:flex-col @max-xs:items-start @max-xs:justify-center @max-xs:gap-0"
        key={id}
      >
        <span className="w-15 shrink-0 text-muted-foreground tabular-nums @max-xs:text-xs">
          {id}
        </span>
        <span className="whitespace-nowrap font-medium">{title}</span>
      </li>
    ))}
  </ul>
);

const turnClassName = cn(
  buttonVariants({ variant: 'outline' }),
  'aria-disabled:pointer-events-none aria-disabled:opacity-64 @max-md:w-9 @max-md:px-0'
);

type TurnProps = { children: ReactNode; label: string; to: number; onOpen: (page: number) => void };

const TurnLink = ({ children, label, to, onOpen }: TurnProps) => {
  const target = Math.min(Math.max(to, 1), lastPage);

  return (
    <PaginationLink
      aria-disabled={to !== target}
      aria-label={label}
      className={turnClassName}
      href={`?page=${target}`}
      onClick={(event) => {
        event.preventDefault();
        onOpen(target);
      }}
      size="default"
    >
      {children}
    </PaginationLink>
  );
};

export function Group27() {
  const [page, setPage] = useState(5);
  const tickets = ticketsOn(page);
  const first = (page - 1) * pageSize;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
        <FrameTitle>Open tickets</FrameTitle>
        <p className="text-muted-foreground text-sm">Newest first</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <TicketList tickets={tickets} />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 pt-2 pb-1 ps-4 pe-1 @max-md:justify-center @max-md:px-0">
        <p className="text-muted-foreground text-sm tabular-nums @max-md:hidden">
          Page {page} of {lastPage}
        </p>
        <Pagination aria-label="Pages of open tickets" className="mx-0 w-auto">
          <Group aria-label="Turn the page">
            <TurnLink label="Go to previous page" onOpen={setPage} to={page - 1}>
              <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
              <span className="@max-md:hidden">Previous</span>
            </TurnLink>
            <GroupSeparator />
            <GroupText aria-live="polite" className="w-40 justify-center px-0 tabular-nums sm:w-36">
              {first + 1} to {first + tickets.length} of {total}
            </GroupText>
            <GroupSeparator />
            <TurnLink label="Go to next page" onOpen={setPage} to={page + 1}>
              <span className="@max-md:hidden">Next</span>
              <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
            </TurnLink>
          </Group>
        </Pagination>
      </FrameFooter>
    </Frame>
  );
}
