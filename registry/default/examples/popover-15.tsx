'use client';

import { SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/registry/default/ui/combobox';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Popover,
  PopoverClose,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

const anthony = {
  name: 'Anthony Quane',
  initials: 'AQ',
  color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
};
const anton = {
  name: 'Anton Klymko',
  initials: 'AK',
  color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
};
const michael = {
  name: 'Michael Lever',
  initials: 'ML',
  color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
};
const tim = {
  name: 'Tim Collins',
  initials: 'TC',
  color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};

type Person = typeof anthony;
type Ticket = { id: string; title: string; place: string; person: Person | null };

const people = [anthony, anton, michael, tim];

const firstTickets: Ticket[] = [
  { id: 'T-2046', title: 'Door reader is off', place: 'Hall 1', person: anthony },
  { id: 'T-2045', title: 'VPN drops out', place: 'Floor 3', person: michael },
  { id: 'T-2043', title: 'Mailbox is full', place: 'Floor 2', person: michael },
  { id: 'T-2042', title: 'No sound in calls', place: 'Floor 2', person: tim },
];

const Face = ({ person }: { person: Person | null }) =>
  person === null ? (
    <span
      aria-hidden="true"
      className="size-5 shrink-0 rounded-full border border-foreground/24 border-dashed"
    />
  ) : (
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
      <AvatarFallback className={person.color}>{person.initials}</AvatarFallback>
    </Avatar>
  );

type PickProps = { person: Person | null; onPick: (person: Person | null) => void };

const PersonList = ({ person, onPick }: PickProps) => (
  <Combobox
    autoHighlight
    defaultInputValue=""
    inline
    items={people}
    itemToStringLabel={({ name }: Person) => name}
    onValueChange={(next) => next !== null && onPick(next)}
    open
    value={person}
  >
    <div className="p-2 pb-1">
      <ComboboxInput
        aria-label="Find a person"
        placeholder="e.g. Tim Collins"
        showTrigger={false}
        startAddon={<SearchIcon />}
      />
    </div>
    <ComboboxEmpty>No people match</ComboboxEmpty>
    <ComboboxList>
      {(item: Person) => (
        <ComboboxItem className="sm:min-h-8" key={item.initials} value={item}>
          <span className="flex items-center gap-2">
            <Face person={item} />
            {item.name}
          </span>
        </ComboboxItem>
      )}
    </ComboboxList>
  </Combobox>
);

const AssignPopover = ({ ticket, onPick }: { ticket: Ticket; onPick: PickProps['onPick'] }) => {
  const { id, title, person } = ticket;
  const [open, setOpen] = useState(false);
  const pick = (next: Person | null) => {
    onPick(next);
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        aria-label={`${title}, ${person?.name ?? 'nobody yet'}, assign`}
        render={
          <Button
            className="w-39 justify-start px-1 sm:w-37 sm:px-1 @max-xs:w-auto"
            size="sm"
            variant="outline"
          />
        }
      >
        <Face person={person} />
        <span className="@max-xs:hidden">{person?.name ?? 'Assign'}</span>
      </PopoverTrigger>
      <PopoverPopup
        align="end"
        className="w-58 *:data-[slot=popover-viewport]:py-0 *:data-[slot=popover-viewport]:[--viewport-inline-padding:0px]"
      >
        <PopoverTitle className="sr-only">Who takes {id}</PopoverTitle>
        <PersonList onPick={pick} person={person} />
        <div className="border-t p-1">
          {/* The inset lines the circle up with the faces above it. */}
          <PopoverClose
            disabled={person === null}
            onClick={() => onPick(null)}
            render={
              <Button
                className="w-full justify-start rounded-sm ps-[calc(--spacing(8)-1px)] font-normal"
                variant="ghost"
              />
            }
          >
            <Face person={null} />
            Unassign
          </PopoverClose>
        </div>
      </PopoverPopup>
    </Popover>
  );
};

export function Popover15() {
  const [tickets, setTickets] = useState(firstTickets);
  const assign = (id: string, person: Person | null) =>
    setTickets(tickets.map((ticket) => (ticket.id === id ? { ...ticket, person } : ticket)));

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>New tickets</FrameTitle>
        <p className="text-muted-foreground text-sm">{tickets.length} tickets</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {tickets.map((ticket) => (
            <li
              className="flex items-center justify-between gap-3 border-t px-4 py-2 transition-colors first:border-t-0 has-data-popup-open:bg-primary/4"
              key={ticket.id}
            >
              <div className="min-w-0">
                <p className="font-medium text-sm leading-5">{ticket.title}</p>
                <p className="text-muted-foreground text-xs leading-4">
                  {ticket.id} · {ticket.place}
                </p>
              </div>
              <AssignPopover onPick={(person) => assign(ticket.id, person)} ticket={ticket} />
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
