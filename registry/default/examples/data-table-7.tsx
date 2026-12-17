'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Button } from '@/registry/default/ui/button';
import {
  DataTable,
  DataTableCount,
  DataTableFilter,
  DataTableFooter,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/registry/default/ui/empty';

const tickets = [
  { title: 'Printer takes no paper', site: 'Leeds', age: '1 d' },
  { title: 'Printer in Hall 2 is slow', site: 'Dublin', age: '3 h' },
  { title: 'Second screen stays black', site: 'Leeds', age: '1 d' },
  { title: 'No network on floor 2', site: 'Cork', age: '12 min' },
  { title: 'Door card is lost', site: 'Cork', age: '2 d' },
];

const column = columnsFor<(typeof tickets)[number]>();

const columns = column.columns([
  column.accessor('title', { header: 'Ticket', meta: { className: 'font-medium' } }),
  column.accessor('site', { header: 'Site' }),
  column.accessor('age', {
    header: 'Open for',
    enableSorting: false,
    meta: { className: 'text-end' },
  }),
]);

type NoTicketsProps = { words: string; elsewhere: number; onWiden: () => void };

const NoTickets = ({ words, elsewhere, onWiden }: NoTicketsProps) => (
  <Empty className="gap-4 py-10 md:py-10">
    <EmptyHeader>
      <EmptyTitle className="font-semibold text-base">No “{words}” at this site</EmptyTitle>
      <EmptyDescription className="text-sm">
        {elsewhere === 0
          ? 'No other site has a ticket with this word.'
          : `${elsewhere} ${elsewhere === 1 ? 'ticket at another site has' : 'tickets at other sites have'} this word.`}
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button onClick={onWiden} variant="outline">
        Search all sites
      </Button>
    </EmptyContent>
  </Empty>
);

export function DataTable7() {
  const table = useDataTable({
    data: tickets,
    columns,
    getRowId: ({ title }) => title,
    initialState: { columnFilters: [{ id: 'site', value: ['Cork'] }], globalFilter: 'printer' },
  });
  const words = String(table.state.globalFilter ?? '');
  const elsewhere = tickets.filter(({ title }) =>
    title.toLowerCase().includes(words.toLowerCase())
  ).length;

  return (
    <DataTable className="max-w-lg" table={table}>
      <DataTableTools>
        <DataTableSearch placeholder="Search tickets" />
        <DataTableFilter column="site" />
      </DataTableTools>
      <DataTableRows
        aria-label="Tickets"
        empty={
          <NoTickets
            elsewhere={elsewhere}
            onWiden={() => table.setColumnFilters([])}
            words={words}
          />
        }
      />
      <DataTableFooter>
        <DataTableCount noun="tickets" />
      </DataTableFooter>
    </DataTable>
  );
}
