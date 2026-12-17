'use client';

import { useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import {
  DataTable,
  DataTableFooter,
  DataTableRows,
  DataTableTitle,
  DataTableTools,
} from '@/registry/default/ui/data-table';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const nobody = 'Nobody yet';
const people = [nobody, 'Anthony Quane', 'Michael Lever', 'Tim Collins'];

const firstTickets = [
  { title: 'No Wi-Fi in Hall 2', age: '5 h', who: 'Tim Collins' },
  { title: 'Printer takes no paper', age: '1 d', who: nobody },
  { title: 'Door card is lost', age: '2 d', who: 'Anthony Quane' },
  { title: 'Longer monitor cable', age: '3 d', who: nobody },
];

type Ticket = (typeof firstTickets)[number];
type WhoProps = { ticket: Ticket; onChange: (who: string) => void };

const Who = ({ ticket: { title, who }, onChange }: WhoProps) => (
  <Select onValueChange={(next) => onChange(next ?? who)} value={who}>
    <SelectTrigger
      aria-label={`Who takes ${title}`}
      className={`w-40 ${who === nobody ? 'text-muted-foreground' : ''}`}
      size="sm"
    >
      <SelectValue />
    </SelectTrigger>
    <SelectPopup>
      {people.map((person) => (
        <SelectItem key={person} value={person}>
          {person}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

const column = columnsFor<Ticket>();

const columnsWith = (onAssign: (title: string, who: string) => void) =>
  column.columns([
    column.accessor('title', { header: 'Ticket', meta: { className: 'font-medium' } }),
    column.accessor('age', {
      header: 'Open for',
      enableSorting: false,
      meta: { className: 'text-muted-foreground @max-md:hidden' },
    }),
    column.accessor('who', {
      header: 'Who',
      meta: { className: 'w-40' },
      cell: ({ row: { original } }) => (
        <Who onChange={(who) => onAssign(original.title, who)} ticket={original} />
      ),
    }),
  ]);

const leftWords = (left: number) => {
  if (left === 0) return 'Every ticket has somebody';
  return `${left} ${left === 1 ? 'ticket waits' : 'tickets wait'} for somebody`;
};

export function DataTable14() {
  const [tickets, setTickets] = useState(firstTickets);
  const [columns] = useState(() =>
    columnsWith((title, who) =>
      setTickets((current) =>
        current.map((ticket) => (ticket.title === title ? { ...ticket, who } : ticket))
      )
    )
  );
  const table = useDataTable({ data: tickets, columns, getRowId: ({ title }) => title });

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools>
        <DataTableTitle>Tickets that are open</DataTableTitle>
      </DataTableTools>
      <DataTableRows aria-label="Tickets that are open" />
      <DataTableFooter>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {leftWords(tickets.filter(({ who }) => who === nobody).length)}
        </p>
      </DataTableFooter>
    </DataTable>
  );
}
