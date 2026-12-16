'use client';

import { EllipsisIcon, EyeIcon } from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const people = {
  ML: {
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  VB: {
    name: 'Vasilii Boldurean',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  AQ: {
    name: 'Anthony Quane',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
} as const;

type Ticket = {
  id: string;
  title: string;
  place: string;
  owner?: keyof typeof people;
  isWaiting?: boolean;
  isWatched?: boolean;
};

const firstTickets: Ticket[] = [
  {
    id: 'laptop',
    title: 'Laptop does not start',
    place: 'Floor 2 · 1 hour ago',
    owner: 'ML',
  },
  {
    id: 'screen',
    title: 'No picture on the screen',
    place: 'Floor 3 · 25 minutes ago',
    isWatched: true,
  },
  { id: 'network', title: 'No network', place: 'Hall 2 · 8 minutes ago' },
];

type Move = {
  id: string;
  name: string;
  keys?: string;
  fits: (ticket: Ticket) => boolean;
  change: Partial<Ticket>;
  done: string;
};

// One list for the menu and for the keyboard, so a key in the menu is a key that works.
const moves: Move[] = [
  {
    id: 'take',
    name: 'Take it',
    keys: 'T',
    fits: ({ owner }) => owner !== 'VB',
    change: { owner: 'VB', isWaiting: false },
    done: 'is yours now',
  },
  {
    id: 'hand',
    name: 'Hand to Anthony Quane',
    fits: ({ owner }) => owner !== 'AQ',
    change: { owner: 'AQ', isWaiting: false },
    done: 'goes to Anthony Quane',
  },
  {
    id: 'wait',
    name: 'Set to waiting',
    keys: 'W',
    fits: ({ isWaiting }) => !isWaiting,
    change: { isWaiting: true },
    done: 'is waiting',
  },
  {
    id: 'go-on',
    name: 'Stop waiting',
    keys: 'W',
    fits: ({ isWaiting }) => isWaiting === true,
    change: { isWaiting: false },
    done: 'waits no longer',
  },
];

const stateOf = ({ owner, isWaiting }: Ticket) => {
  if (isWaiting) return { name: 'Waiting', tone: 'warning' } as const;
  return owner
    ? ({ name: 'In work', tone: 'info' } as const)
    : ({ name: 'New', tone: 'secondary' } as const);
};

type TicketProps = {
  ticket: Ticket;
  onMove: (move: Move) => void;
  onWatch: (isWatched: boolean) => void;
};

// One list for both menus: the items of a context menu are the items of a menu.
const TicketActions = ({ ticket, onMove, onWatch }: TicketProps) => (
  <>
    {moves
      .filter(({ fits }) => fits(ticket))
      .map((move) => (
        <ContextMenuItem key={move.id} onClick={() => onMove(move)}>
          {move.name}
          {move.keys && <ContextMenuShortcut>{move.keys}</ContextMenuShortcut>}
        </ContextMenuItem>
      ))}
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem checked={ticket.isWatched ?? false} onCheckedChange={onWatch}>
      Watch this ticket
    </ContextMenuCheckboxItem>
  </>
);

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const MoreButton = (props: TicketProps) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`Actions for ${props.ticket.title}`}
          className="absolute end-2 top-1/2 -translate-y-1/2 text-muted-foreground"
          size="icon-sm"
          variant="ghost"
        />
      }
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-52">
      <TicketActions {...props} />
    </MenuPopup>
  </Menu>
);

const Owner = ({ owner }: Pick<Ticket, 'owner'>) =>
  owner ? (
    <Avatar className="@max-2xs:hidden [--avatar-size:--spacing(7)]">
      <AvatarFallback aria-hidden="true" className={`text-[.625rem] ${people[owner].color}`}>
        {owner}
      </AvatarFallback>
      <span className="sr-only">{people[owner].name}</span>
    </Avatar>
  ) : (
    <span className="@max-2xs:hidden size-7 shrink-0 rounded-full border border-input border-dashed">
      <span className="sr-only">Nobody yet</span>
    </span>
  );

const TicketRow = (props: TicketProps) => {
  const { id, title, place, owner, isWatched } = props.ticket;
  const state = stateOf(props.ticket);

  const press = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const move = moves.find(
      ({ keys, fits }) => keys === event.key.toUpperCase() && fits(props.ticket)
    );
    if (move) props.onMove(move);
  };

  return (
    <li className="relative border-t first:border-t-0 has-data-popup-open:bg-primary/4">
      <ContextMenu>
        <ContextMenuTrigger className="flex select-none items-center gap-3 py-2.5 ps-4 pe-11">
          <Owner owner={owner} />
          <div className="min-w-0 flex-1">
            <p className="font-medium text-sm leading-5">
              <a
                className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href={`#${id}`}
                onKeyDown={press}
              >
                {title}
              </a>
            </p>
            <p className="flex items-center gap-1.5 text-muted-foreground text-xs leading-4">
              {place}
              {isWatched && (
                <>
                  <EyeIcon aria-hidden="true" className="size-3.5 shrink-0" />
                  <span className="sr-only">, you watch it</span>
                </>
              )}
            </p>
          </div>
          <Badge variant={state.tone}>{state.name}</Badge>
        </ContextMenuTrigger>
        <ContextMenuPopup aria-label={`Actions for ${title}`} className="w-52">
          <TicketActions {...props} />
        </ContextMenuPopup>
      </ContextMenu>
      <MoreButton {...props} />
    </li>
  );
};

export function ContextMenu16() {
  const [tickets, setTickets] = useState(firstTickets);
  const [note, setNote] = useState('Right-click a ticket or press ⋯');

  const change = ({ id, title }: Ticket, changes: Partial<Ticket>, words: string) => {
    setTickets(tickets.map((ticket) => (ticket.id === id ? { ...ticket, ...changes } : ticket)));
    setNote(`“${title}” ${words}`);
  };

  return (
    <div className="@container flex w-full max-w-md flex-col gap-3">
      <Frame>
        <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
          <FrameTitle>Service desk</FrameTitle>
          <p className="text-muted-foreground text-sm">{tickets.length} tickets</p>
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          <ul>
            {tickets.map((ticket) => (
              <TicketRow
                key={ticket.id}
                onMove={(move) => change(ticket, move.change, move.done)}
                onWatch={(isWatched) =>
                  change(ticket, { isWatched }, isWatched ? 'is on your list' : 'is off your list')
                }
                ticket={ticket}
              />
            ))}
          </ul>
        </FramePanel>
      </Frame>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs max-sm:min-h-8">
        {note}
      </p>
    </div>
  );
}
