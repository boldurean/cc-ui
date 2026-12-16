'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const states = {
  fresh: { name: 'New', tone: 'secondary' },
  working: { name: 'In work', tone: 'info' },
  waiting: { name: 'Waiting', tone: 'warning' },
} as const;

type Ticket = {
  id: string;
  name: string;
  place: string;
  state: keyof typeof states;
  open: string;
  holder?: string;
};

const firstTickets: Ticket[] = [
  {
    id: 'INC-2233',
    name: 'Disk failed in a server',
    place: 'Rack B2, Dublin',
    state: 'working',
    open: '3 hours',
  },
  {
    id: 'INC-2234',
    name: 'Laptop does not start',
    place: 'Floor 2, Dublin',
    state: 'waiting',
    open: '2 hours',
  },
  {
    id: 'INC-2236',
    name: 'No picture on the screen',
    place: 'Floor 3, Leeds',
    state: 'fresh',
    open: '50 min',
  },
  {
    id: 'INC-2237',
    name: 'No network',
    place: 'Hall 2, Bristol',
    state: 'fresh',
    open: '25 min',
  },
  {
    id: 'INC-2238',
    name: 'Dock does not charge',
    place: 'Floor 1, Cork',
    state: 'fresh',
    open: '8 min',
  },
];

const ids = firstTickets.map(({ id }) => id);
const people = ['Anthony Quane', 'Michael Lever', 'Tim Collins'];
const allTickets = `${ids.length} tickets`;

type BarProps = {
  empty: boolean;
  onClear: () => void;
  onWait: () => void;
  onHandOver: (person: string) => void;
};

// Off and not gone when nothing is picked, so the bar keeps its shape and the focus.
const Actions = ({ empty, onClear, onWait, onHandOver }: BarProps) => (
  <>
    <Button disabled={empty} focusableWhenDisabled onClick={onClear} size="sm" variant="ghost">
      Clear
    </Button>
    <div className="flex flex-wrap gap-2 @max-lg:w-full @max-lg:*:flex-1">
      <Button disabled={empty} focusableWhenDisabled onClick={onWait} size="sm" variant="outline">
        Set to waiting
      </Button>
      <Menu>
        <MenuTrigger disabled={empty} render={<Button focusableWhenDisabled size="sm" />}>
          Hand over
        </MenuTrigger>
        <MenuPopup align="end">
          {people.map((person) => (
            <MenuItem key={person} onClick={() => onHandOver(person)}>
              {person}
            </MenuItem>
          ))}
        </MenuPopup>
      </Menu>
    </div>
  </>
);

type RowProps = { ticket: Ticket; picked: boolean; onPick: (picked: boolean) => void };

const TicketRow = ({ ticket, picked, onPick }: RowProps) => (
  <TableRow data-state={picked ? 'selected' : undefined}>
    <TableCell>
      <Checkbox aria-label={`Pick ${ticket.id}`} checked={picked} onCheckedChange={onPick} />
    </TableCell>
    <TableCell className="whitespace-normal py-2">
      <p className="font-medium leading-5">{ticket.name}</p>
      <p className="text-muted-foreground text-xs leading-4">
        {[ticket.id, ticket.holder].filter(Boolean).join(' · ')}
      </p>
    </TableCell>
    <TableCell className="text-muted-foreground @max-lg:hidden">{ticket.place}</TableCell>
    <TableCell>
      <Badge variant={states[ticket.state].tone}>{states[ticket.state].name}</Badge>
    </TableCell>
    <TableCell className="text-right text-muted-foreground @max-sm:hidden">{ticket.open}</TableCell>
  </TableRow>
);

type TicketTableProps = {
  tickets: Ticket[];
  picked: string[];
  onPick: (picked: string[]) => void;
};

const TicketTable = ({ tickets, picked, onPick }: TicketTableProps) => (
  <Table aria-label="Open tickets">
    <TableHeader>
      <TableRow>
        <TableHead>
          <Checkbox
            aria-label="Pick all tickets"
            checked={picked.length === ids.length}
            indeterminate={picked.length > 0 && picked.length < ids.length}
            onCheckedChange={(all) => onPick(all ? ids : [])}
          />
        </TableHead>
        <TableHead>Ticket</TableHead>
        <TableHead className="@max-lg:hidden">Place</TableHead>
        <TableHead className="w-24">State</TableHead>
        <TableHead className="w-24 text-right @max-sm:hidden">Open for</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {tickets.map((ticket) => (
        <TicketRow
          key={ticket.id}
          onPick={(add) =>
            onPick(add ? [...picked, ticket.id] : picked.filter((id) => id !== ticket.id))
          }
          picked={picked.includes(ticket.id)}
          ticket={ticket}
        />
      ))}
    </TableBody>
  </Table>
);

export function Checkbox13() {
  const [tickets, setTickets] = useState(firstTickets);
  const [picked, setPicked] = useState(['INC-2234', 'INC-2236']);
  const [news, setNews] = useState(allTickets);

  const pick = (next: string[]) => {
    setPicked(next);
    setNews(allTickets);
  };
  const change = (part: Partial<Ticket>, done: string) => {
    setTickets(
      tickets.map((ticket) => (picked.includes(ticket.id) ? { ...ticket, ...part } : ticket))
    );
    setPicked([]);
    setNews(`${picked.length} ${done}`);
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="min-h-12 flex-row flex-wrap items-center gap-2 px-2 py-2">
        <FrameTitle aria-live="polite" className="flex-1 ps-2 tabular-nums">
          {picked.length > 0 ? `${picked.length} of ${ids.length} picked` : news}
        </FrameTitle>
        <Actions
          empty={picked.length === 0}
          onClear={() => pick([])}
          onHandOver={(holder) => change({ holder }, `handed to ${holder.split(' ').at(0)}`)}
          onWait={() => change({ state: 'waiting' }, 'set to waiting')}
        />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <TicketTable onPick={pick} picked={picked} tickets={tickets} />
      </FramePanel>
    </Frame>
  );
}
