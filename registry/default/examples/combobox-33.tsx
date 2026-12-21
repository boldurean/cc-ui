'use client';

import { FileTextIcon, SearchIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
import { Field, FieldLabel } from '@/registry/default/ui/field';

type Ticket = { id: string; title: string };

const tickets: Ticket[] = [
  { id: 'INC-2231', title: 'Switch in rack A8 reboots' },
  { id: 'INC-2228', title: 'Laptop for a new starter' },
  { id: 'INC-2219', title: 'Fan in rack C4 is loud' },
  { id: 'INC-2212', title: 'Printer on floor 2 is offline' },
  { id: 'INC-2207', title: 'Label the cables in rack B2' },
  { id: 'INC-2198', title: 'Power cable in A8 is loose' },
  { id: 'INC-2190', title: 'Docking station drops the network' },
];

const linesOf = ({ id, title }: Ticket) => `${id} ${title}`.toLowerCase();

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-foreground">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

type LinkedProps = { linked: Ticket[]; onUnlink: (ticket: Ticket) => void };

// Room for three from the start, so a new one moves nothing. With more, the list scrolls.
const LinkedTickets = ({ linked, onUnlink }: LinkedProps) => (
  <ul
    aria-label="Linked tickets"
    aria-live="polite"
    className="flex h-29 w-full flex-col gap-1 overflow-y-auto"
  >
    {linked.map((ticket) => (
      <li
        className="flex h-9 shrink-0 items-center gap-2 rounded-lg bg-muted ps-3 pe-1 text-sm"
        key={ticket.id}
      >
        <FileTextIcon aria-hidden="true" className="size-4 shrink-0 opacity-80" />
        {ticket.id}
        <span className="min-w-0 flex-1 truncate text-muted-foreground">{ticket.title}</span>
        <Button
          aria-label={`Unlink ${ticket.id}`}
          className="-my-1 focus-visible:ring-inset"
          onClick={() => onUnlink(ticket)}
          size="icon-sm"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </li>
    ))}
    {linked.length === 0 && (
      <li className="flex h-9 items-center rounded-lg bg-muted px-3 text-muted-foreground text-sm">
        No tickets linked yet
      </li>
    )}
  </ul>
);

type SearchProps = { choices: Ticket[]; onLink: (ticket: Ticket) => void };

const TicketSearch = ({ choices, onLink }: SearchProps) => {
  const [text, setText] = useState('');

  // A picked ticket moves to the list below, so the field is free for the next search.
  return (
    <Combobox
      autoHighlight
      filter={(ticket: Ticket, query) => linesOf(ticket).includes(query.toLowerCase())}
      inputValue={text}
      itemToStringLabel={({ id }: Ticket) => id}
      items={choices}
      onInputValueChange={(next, { reason }) => setText(reason === 'item-press' ? '' : next)}
      onValueChange={(ticket) => ticket !== null && onLink(ticket)}
      value={null}
    >
      <ComboboxInput placeholder="e.g. rack A8" showTrigger={false} startAddon={<SearchIcon />} />
      <ComboboxPopup>
        <ComboboxEmpty>No tickets match</ComboboxEmpty>
        <ComboboxList>
          {(ticket: Ticket) => (
            <ComboboxItem
              className="grid-cols-[0_minmax(0,1fr)] gap-0 py-1.5 pe-2"
              key={ticket.id}
              value={ticket}
            >
              <span className="block text-sm leading-5">
                <Match query={text.trim()} text={ticket.id} />
              </span>
              <span className="block text-muted-foreground text-xs leading-4">
                <Match query={text.trim()} text={ticket.title} />
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
};

export function Combobox33() {
  const [linked, setLinked] = useState(tickets.filter(({ id }) => id === 'INC-2198'));
  const choices = tickets.filter((ticket) => !linked.includes(ticket));

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Related tickets</FieldLabel>
      <TicketSearch choices={choices} onLink={(ticket) => setLinked([ticket, ...linked])} />
      <LinkedTickets
        linked={linked}
        onUnlink={(ticket) => setLinked(linked.filter((item) => item !== ticket))}
      />
    </Field>
  );
}
