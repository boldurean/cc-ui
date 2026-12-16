'use client';

import { ChevronRightIcon, PlusIcon } from 'lucide-react';
import { type MouseEvent, type Ref, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const lists = [
  { name: 'Open', note: 'Somebody works on them' },
  { name: 'Waiting', note: 'For a part or an answer' },
  { name: 'Solved', note: 'Since this morning' },
] as const;

const people = {
  ML: {
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  AQ: {
    name: 'Anthony Quane',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  TC: {
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  AK: {
    name: 'Anton Klymko',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
};

type ListName = (typeof lists)[number]['name'];
type Row = [id: string, title: string, site: string, by: keyof typeof people, since: string];

const rows: Record<ListName, Row[]> = {
  Open: [
    ['T-2064', 'Laptop does not start', 'Dublin', 'ML', '12 minutes ago'],
    ['T-2063', 'No Wi-Fi in Hall 2', 'Dublin', 'AQ', '40 minutes ago'],
    ['T-2061', 'Disk is full on the backup server', 'Leeds', 'AQ', 'Today, 9:30'],
    ['T-2060', 'Printer asks for a password', 'Cork', 'ML', 'Today, 9:05'],
    ['T-2058', 'Second screen stays black', 'Dublin', 'TC', 'Today, 8:40'],
    ['T-2055', 'Headset has no sound', 'Leeds', 'ML', 'Yesterday, 16:20'],
    ['T-2054', 'Patch cable is too short', 'Cork', 'AK', 'Yesterday, 15:10'],
    ['T-2052', 'Docking station loses the mouse', 'Dublin', 'AQ', 'Yesterday, 11:45'],
    ['T-2049', 'Port 12 on the switch is dark', 'Leeds', 'AK', 'Yesterday, 10:20'],
    ['T-2047', 'Door reader is slow', 'Cork', 'ML', 'Yesterday, 9:15'],
    ['T-2046', 'Laptop for a new starter', 'Dublin', 'AQ', '11 December'],
  ],
  Waiting: [
    ['T-2051', 'Laptop needs a new battery', 'Leeds', 'ML', 'Yesterday, 10:50'],
    ['T-2044', 'Fan in rack A2 is loud', 'Cork', 'TC', '11 December'],
  ],
  Solved: [
    ['T-2059', 'Mail does not load', 'Cork', 'ML', 'Today, 8:55'],
    ['T-2057', 'Login asks for a code twice', 'Dublin', 'AQ', 'Today, 8:20'],
  ],
};

const startTickets = lists.flatMap(({ name: list }) =>
  rows[list].map(([id, title, site, by, since]) => ({ id, title, site, by, since, list }))
);

type Ticket = Omit<(typeof startTickets)[number], 'list'> & { list: ListName };
type Place = { list: ListName | null; id: string | null };

const linkTo = (name: string, onGo: () => void) => ({
  href: `#${name.toLowerCase()}`,
  onClick: (event: MouseEvent) => {
    event.preventDefault();
    onGo();
  },
});

// Blue only for what waits for people. The other counts stay gray.
const Count = ({ list, count }: { list: ListName; count: number }) => (
  <Badge
    className={list === 'Open' ? undefined : 'bg-foreground/8'}
    variant={list === 'Open' ? 'cobalt' : 'secondary'}
  >
    {count}
    <span className="sr-only"> tickets</span>
  </Badge>
);

type ListStepProps = { list: ListName; count: number; onGo: () => void };

const ListLink = ({ list, count, onGo }: ListStepProps) => (
  <>
    <BreadcrumbItem aria-live="polite" className="@max-xs:hidden">
      <BreadcrumbLink {...linkTo(list, onGo)}>{list}</BreadcrumbLink>
      <Count count={count} list={list} />
    </BreadcrumbItem>
    <BreadcrumbItem className="@xs:hidden">
      <Menu>
        <MenuTrigger
          aria-label="Show the step in between"
          render={<Button className="-my-1" size="icon-xs" variant="secondary" />}
        >
          <BreadcrumbEllipsis />
        </MenuTrigger>
        <MenuPopup align="start">
          <MenuLinkItem {...linkTo(list, onGo)}>{list}</MenuLinkItem>
        </MenuPopup>
      </Menu>
    </BreadcrumbItem>
  </>
);

type TrailProps = Place & { count: number; onGo: (place: Place) => void; ref: Ref<HTMLElement> };

const Trail = ({ list, id, count, onGo, ref }: TrailProps) => (
  <Breadcrumb className="outline-none" ref={ref} tabIndex={-1}>
    <BreadcrumbList>
      <BreadcrumbItem>
        {list ? (
          <BreadcrumbLink {...linkTo('Tickets', () => onGo({ list: null, id: null }))}>
            Tickets
          </BreadcrumbLink>
        ) : (
          <BreadcrumbPage>Tickets</BreadcrumbPage>
        )}
      </BreadcrumbItem>
      {list && <BreadcrumbSeparator />}
      {list && id && (
        <>
          <ListLink count={count} list={list} onGo={() => onGo({ list, id: null })} />
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{id}</BreadcrumbPage>
          </BreadcrumbItem>
        </>
      )}
      {list && !id && (
        <BreadcrumbItem>
          <BreadcrumbPage>{list}</BreadcrumbPage>
          <Count count={count} list={list} />
        </BreadcrumbItem>
      )}
    </BreadcrumbList>
  </Breadcrumb>
);

const rowClassName =
  'flex min-h-13.5 w-full cursor-pointer items-center gap-3 px-4 py-2 text-start text-sm leading-5 outline-none hover:bg-accent focus-visible:bg-accent @max-md:min-h-16';

type TicketRowProps = { ticket: Ticket; onOpen: () => void };

const TicketRow = ({ ticket: { title, site, by, since }, onOpen }: TicketRowProps) => (
  <button className={rowClassName} onClick={onOpen} type="button">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${people[by].color}`}>{by}</AvatarFallback>
    </Avatar>
    <span className="min-w-0 flex-1">
      <span className="block font-medium">{title}</span>
      <span className="@md:hidden block text-muted-foreground text-xs leading-4">{since}</span>
    </span>
    <span className="w-30 text-muted-foreground @max-md:hidden">{site}</span>
    <span className="w-30 text-end text-muted-foreground tabular-nums @max-md:hidden">{since}</span>
    <span className="sr-only">With {people[by].name}</span>
  </button>
);

type ListRowProps = { list: (typeof lists)[number]; count: number; onOpen: () => void };

const ListRow = ({ list: { name, note }, count, onOpen }: ListRowProps) => (
  <button className={rowClassName} onClick={onOpen} type="button">
    <span className="min-w-0 flex-1">
      <span className="block font-medium">{name}</span>
      <span className="block text-muted-foreground text-xs leading-4">{note}</span>
    </span>
    <Count count={count} list={name} />
    <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 opacity-80" />
  </button>
);

type TicketPageProps = { ticket: Ticket; onMove: (list: ListName) => void };

const TicketPage = ({ ticket, onMove }: TicketPageProps) => {
  const isSolved = ticket.list === 'Solved';
  const facts = { With: people[ticket.by].name, Site: ticket.site, Since: ticket.since };

  return (
    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 p-4">
      <div className="min-w-0 @max-md:w-full">
        <p className="font-bold font-heading text-xl leading-7">{ticket.id}</p>
        <p className="text-muted-foreground text-sm">{ticket.title}</p>
      </div>
      <Button
        className="@max-md:order-last"
        onClick={() => onMove(isSolved ? 'Open' : 'Solved')}
        variant="outline"
      >
        {isSolved ? 'Open again' : 'Mark as solved'}
      </Button>
      <dl className="w-full text-sm leading-5">
        {Object.entries(facts).map(([name, value]) => (
          <div className="flex gap-4 border-t py-2" key={name}>
            <dt className="w-22 shrink-0 text-muted-foreground @max-md:w-12">{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export function Breadcrumb14() {
  const [tickets, setTickets] = useState<Ticket[]>(startTickets);
  const [place, setPlace] = useState<Place>({ list: 'Open', id: null });
  const trail = useRef<HTMLElement>(null);

  const ticketsIn = (list: ListName | null) => tickets.filter((ticket) => ticket.list === list);
  const ticket = tickets.find(({ id }) => id === place.id);
  // A solved ticket changes its list, and the trail goes with it.
  const list = ticket?.list ?? place.list;

  // The pressed step or row is gone on the next page, so the focus moves to the trail.
  const goTo = (next: Place) => {
    setPlace(next);
    trail.current?.focus({ preventScroll: true });
  };

  const move = (to: ListName) =>
    setTickets(tickets.map((one) => (one.id === place.id ? { ...one, list: to } : one)));

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2">
        <Trail count={ticketsIn(list).length} id={place.id} list={list} onGo={goTo} ref={trail} />
        <Button size="sm" variant="ghost">
          <PlusIcon aria-hidden="true" />
          <span className="@max-md:sr-only">New ticket</span>
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ScrollArea className="h-60 @max-md:h-68" key={place.id ?? place.list} scrollFade>
          {ticket && <TicketPage onMove={move} ticket={ticket} />}
          {!ticket && (
            <ul aria-label={list ? `${list} tickets` : 'Lists of tickets'}>
              {ticketsIn(list).map((one) => (
                <li className="border-t first:border-t-0" key={one.id}>
                  <TicketRow onOpen={() => goTo({ list: one.list, id: one.id })} ticket={one} />
                </li>
              ))}
              {!list &&
                lists.map((one) => (
                  <li className="border-t first:border-t-0" key={one.name}>
                    <ListRow
                      count={ticketsIn(one.name).length}
                      list={one}
                      onOpen={() => goTo({ list: one.name, id: null })}
                    />
                  </li>
                ))}
            </ul>
          )}
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
