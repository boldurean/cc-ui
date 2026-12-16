'use client';

import { Trash2Icon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const tickets = [
  { id: 'T-2041', title: 'Second screen stays black', place: 'Floor 2, desk 14' },
  { id: 'T-2038', title: 'Laptop does not charge', place: 'Floor 1, desk 6' },
  { id: 'T-2035', title: 'Label printer is offline', place: 'Store room' },
];

const rowClassName = 'flex h-14 items-center gap-1 border-t ps-4 pe-2.5 first:border-t-0';

type Ticket = (typeof tickets)[number];
type State = 'deleted' | 'back' | 'hidden';

type TicketRowProps = { ticket: Ticket; isBack: boolean; onDelete: () => void };

const TicketRow = ({ ticket, isBack, onDelete }: TicketRowProps) => (
  <li className={rowClassName}>
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{ticket.title}</p>
      <p className="truncate text-muted-foreground text-xs leading-4">
        {ticket.id} · {ticket.place}
      </p>
    </div>
    <Button
      aria-label={`Delete ${ticket.id}`}
      autoFocus={isBack}
      onClick={onDelete}
      size="icon-sm"
      variant="ghost"
    >
      <Trash2Icon aria-hidden="true" />
    </Button>
  </li>
);

type UndoRowProps = { id: string; onUndo: () => void; onHide: () => void };

const UndoRow = ({ id, onUndo, onHide }: UndoRowProps) => (
  <li className={`${rowClassName} bg-muted/50`}>
    <p className="min-w-0 flex-1 truncate text-muted-foreground text-sm">{id} deleted</p>
    <Button
      aria-label={`Undo, bring ${id} back`}
      autoFocus
      onClick={onUndo}
      size="sm"
      variant="outline"
    >
      Undo
    </Button>
    <Button aria-label={`Hide the note about ${id}`} onClick={onHide} size="sm" variant="ghost">
      Hide
    </Button>
  </li>
);

export function Button43() {
  const [states, setStates] = useState<Partial<Record<string, State>>>({});
  const list = useRef<HTMLUListElement>(null);
  const shown = tickets.filter(({ id }) => states[id] !== 'hidden');
  const open = shown.filter(({ id }) => states[id] !== 'deleted');
  const mark = (id: string, state: State) => setStates({ ...states, [id]: state });

  // The bar goes away with its buttons, so the focus moves to the list.
  const hide = (id: string) => {
    mark(id, 'hidden');
    list.current?.focus();
  };

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Tickets</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {open.length} open
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul aria-label="Tickets" className="outline-none" ref={list} tabIndex={-1}>
          {shown.map((ticket) =>
            states[ticket.id] === 'deleted' ? (
              <UndoRow
                id={ticket.id}
                key={ticket.id}
                onHide={() => hide(ticket.id)}
                onUndo={() => mark(ticket.id, 'back')}
              />
            ) : (
              <TicketRow
                isBack={states[ticket.id] === 'back'}
                key={ticket.id}
                onDelete={() => mark(ticket.id, 'deleted')}
                ticket={ticket}
              />
            )
          )}
          {shown.length === 0 && (
            <li className={`${rowClassName} text-muted-foreground text-sm`}>No tickets left</li>
          )}
        </ul>
      </FramePanel>
    </Frame>
  );
}
