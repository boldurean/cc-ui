'use client';

import { SearchIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxStatus,
} from '@/registry/default/ui/combobox';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

type Ticket = { id: string; title: string; state: string; who: string; when: string };

const newest: Ticket[] = [
  {
    id: 'INC-2231',
    title: 'Switch in rack A8 reboots',
    state: 'Open',
    who: 'Tim Collins',
    when: '9:40',
  },
  {
    id: 'INC-2228',
    title: 'Laptop for a new starter',
    state: 'Waiting',
    who: 'Michael Lever',
    when: '8:15',
  },
  {
    id: 'INC-2219',
    title: 'Fan in rack C4 is loud',
    state: 'Open',
    who: 'Anton Klymko',
    when: '14 Dec',
  },
  {
    id: 'INC-2212',
    title: 'Printer on floor 2 is offline',
    state: 'Waiting',
    who: 'Anthony Quane',
    when: '11 Dec',
  },
  {
    id: 'INC-2207',
    title: 'Label the cables in rack B2',
    state: 'Open',
    who: 'Anton Klymko',
    when: '9 Dec',
  },
];

// The states a ticket goes through, and how many of the older tickets stand in each.
const olderIn = {
  New: 4,
  Planned: 5,
  Open: 11,
  'On site': 2,
  Waiting: 4,
  'On hold': 2,
  Late: 3,
  Reopened: 1,
  Solved: 18,
  Done: 180,
  Canceled: 9,
};

const states = Object.keys(olderIn);
const olderStates = Object.entries(olderIn).flatMap(([state, count]) =>
  Array.from({ length: count }, () => state)
);

const titles = [
  'Monitor stays dark in room 3',
  'Rack B2 needs a power cable',
  'Dock drops the network',
  'Server SRV-0418 runs hot',
  'Move a laptop to Cork',
  'Disk in SRV-0411 is full',
  'Wi-Fi is slow on floor 1',
  'Keys of a keyboard stick',
  'Update the switch in rack D8',
];

const people = ['Michael Lever', 'Tim Collins', 'Anthony Quane', 'Anton Klymko'];
const withoutPerson = ['New', 'Late'];
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

// The step of 97 mixes the states, so the list does not run through them one by one.
const older = olderStates.map((_, position): Ticket => {
  const state = olderStates.at((position * 97) % olderStates.length) ?? 'Done';
  return {
    id: `INC-${2206 - position}`,
    title: titles.at(position % titles.length) ?? '',
    state,
    who: withoutPerson.includes(state) ? 'Nobody yet' : (people.at(position % people.length) ?? ''),
    when: dayFormat.format(new Date(2026, 11, 8 - Math.floor(position / 8))),
  };
});

const tickets = [...newest, ...older];
const pageSize = 5;

const countIn = (name: string) => tickets.filter(({ state }) => state === name).length;

const shownOf = (shown: number, found: number) => {
  if (found === 0) return 'Nothing to show';
  return shown < found ? `The newest ${shown} of ${found}` : `${found} shown`;
};

// The chips stay on one line and scroll inside the field, so the table below never moves.
const PickedStates = ({ picked }: { picked: string[] }) => {
  const line = useRef<HTMLDivElement>(null);
  const newest = picked.at(-1);

  useEffect(() => {
    if (newest !== undefined) line.current?.scrollTo({ left: line.current.scrollWidth });
  }, [newest]);

  return (
    <div
      className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] empty:hidden"
      ref={line}
    >
      {picked.map((state) => (
        <div className="flex shrink-0" key={state}>
          <ComboboxChip aria-label={state} removeProps={{ 'aria-label': `Remove ${state}` }}>
            {state}
          </ComboboxChip>
        </div>
      ))}
    </div>
  );
};

type StateFilterProps = { picked: string[]; onChange: (picked: string[]) => void };

const StateFilter = ({ picked, onChange }: StateFilterProps) => (
  <Field className="w-full flex-row gap-2.5 @lg:w-76">
    <FieldLabel className="h-8 sm:h-7">State</FieldLabel>
    <Combobox autoHighlight items={states} multiple onValueChange={onChange} value={picked}>
      <ComboboxChips className="min-w-0 flex-nowrap">
        <PickedStates picked={picked} />
        <ComboboxChipsInput
          className="min-w-16"
          placeholder={picked.length > 0 ? undefined : 'e.g. Open'}
          size="sm"
        />
      </ComboboxChips>
      <ComboboxPopup>
        <ComboboxEmpty>No states match</ComboboxEmpty>
        <ComboboxList>
          {(state: string) => (
            <ComboboxItem key={state} value={state}>
              <span className="flex items-baseline justify-between gap-3">
                {state}
                <span className="text-muted-foreground text-xs tabular-nums">{countIn(state)}</span>
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
        <ComboboxStatus>
          {picked.length} of {states.length} states
        </ComboboxStatus>
      </ComboboxPopup>
    </Combobox>
  </Field>
);

const TicketRow = ({ ticket: { id, title, state, who, when } }: { ticket: Ticket }) => (
  <TableRow className="h-11 @max-lg:h-14">
    <TableCell className="text-muted-foreground @max-lg:hidden">{id}</TableCell>
    <TableCell>
      <p className="truncate font-medium leading-5">{title}</p>
      <p className="text-muted-foreground text-xs leading-4 @lg:hidden">
        {id}
        <span className="@xs:hidden">, {state}</span>
      </p>
    </TableCell>
    <TableCell className="@max-xs:hidden">
      <Badge variant={state === 'Late' ? 'error' : 'secondary'}>{state}</Badge>
    </TableCell>
    <TableCell className="@max-xl:hidden">{who}</TableCell>
    <TableCell className="text-right text-muted-foreground @max-lg:hidden">{when}</TableCell>
  </TableRow>
);

// The title gets all the room that is left. The others take what their longest word needs.
const Columns = () => (
  <colgroup>
    <col className="w-22 @max-lg:hidden" />
    <col />
    <col className="w-24 @max-xs:hidden sm:w-21" />
    <col className="w-29 @max-xl:hidden" />
    <col className="w-19 @max-lg:hidden" />
  </colgroup>
);

const TicketTable = ({ rows }: { rows: Ticket[] }) => (
  <div className="min-h-55 border-t @max-lg:min-h-70">
    <Table aria-label="Tickets" className="table-fixed">
      <Columns />
      <TableHeader className="sr-only">
        <TableRow>
          <TableHead className="@max-lg:hidden">Number</TableHead>
          <TableHead>Ticket</TableHead>
          <TableHead className="@max-xs:hidden">State</TableHead>
          <TableHead className="@max-xl:hidden">Person</TableHead>
          <TableHead className="@max-lg:hidden">Last change</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((ticket) => (
          <TicketRow key={ticket.id} ticket={ticket} />
        ))}
        {rows.length === 0 && (
          <TableRow>
            <TableCell className="h-55 text-center text-muted-foreground" colSpan={5}>
              No tickets match
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </div>
);

export function Combobox32() {
  const [picked, setPicked] = useState(['Open', 'Waiting']);
  const [text, setText] = useState('');
  const [limit, setLimit] = useState(pageSize);

  const search = text.trim().toLowerCase();
  const found = tickets.filter(
    ({ id, title, state }) =>
      (picked.length === 0 || picked.includes(state)) &&
      `${id} ${title}`.toLowerCase().includes(search)
  );
  const rows = found.slice(0, limit);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Tickets</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {found.length} of {tickets.length}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="flex items-start justify-between gap-3 p-3 @max-lg:flex-col">
          <InputGroup className="@lg:w-55">
            <InputGroupInput
              aria-label="Find a ticket"
              onValueChange={setText}
              placeholder="e.g. INC-2231"
              size="sm"
              type="search"
              value={text}
            />
            <InputGroupAddon>
              <SearchIcon aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>
          <StateFilter onChange={setPicked} picked={picked} />
        </div>
        <TicketTable rows={rows} />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm tabular-nums">
          {shownOf(rows.length, found.length)}
        </p>
        <Button
          disabled={rows.length === found.length}
          onClick={() => setLimit(limit + pageSize)}
          size="sm"
          variant="outline"
        >
          Show more
        </Button>
      </FrameFooter>
    </Frame>
  );
}
