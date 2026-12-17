'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  DataTable,
  DataTableCards,
  DataTableCount,
  DataTableFilter,
  DataTableFooter,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';

const tickets = [
  {
    title: 'No network on floor 2',
    site: 'Cork',
    priority: 'Urgent',
    who: 'Anthony Quane',
    age: '12 min',
  },
  {
    title: 'Server SR-440 is slow',
    site: 'Dublin',
    priority: 'Urgent',
    who: 'Tim Collins',
    age: '1 h',
  },
  {
    title: 'Laptop does not start',
    site: 'Dublin',
    priority: 'High',
    who: 'Michael Lever',
    age: '3 h',
  },
  { title: 'No Wi-Fi in Hall 2', site: 'Dublin', priority: 'High', who: 'Nobody yet', age: '5 h' },
  {
    title: 'Second screen stays black',
    site: 'Leeds',
    priority: 'High',
    who: 'Anthony Quane',
    age: '1 d',
  },
];

type Ticket = (typeof tickets)[number];

const firstShown = 3;

const column = columnsFor<Ticket>();

const columns = column.columns([
  column.accessor('title', { header: 'Ticket' }),
  column.accessor('priority', { header: 'Priority' }),
  column.accessor('site', { header: 'Site' }),
]);

const card = ({ title, site, priority, who, age }: Ticket) => (
  <div className="flex flex-col gap-1 text-sm">
    <p className="flex items-start justify-between gap-3 font-medium">
      {title}
      <Badge variant={priority === 'Urgent' ? 'error' : 'warning'}>{priority}</Badge>
    </p>
    <p className="flex justify-between gap-3 text-muted-foreground">
      <span>
        {who}, {site}
      </span>
      {age}
    </p>
  </div>
);

export function DataTable8() {
  const table = useDataTable({
    data: tickets,
    columns,
    getRowId: ({ title }) => title,
    pageSize: firstShown,
  });

  return (
    <DataTable className="max-w-82" table={table}>
      <DataTableTools>
        <DataTableSearch placeholder="Search tickets" />
        <DataTableFilter choices={['Urgent', 'High']} column="priority" />
        <DataTableFilter column="site" />
      </DataTableTools>
      <DataTableCards aria-label="Tickets">{card}</DataTableCards>
      <DataTableFooter>
        <DataTableCount noun="tickets" />
        {table.getCanNextPage() && (
          <Button onClick={() => table.setPageSize(tickets.length)} variant="outline">
            Show all
          </Button>
        )}
      </DataTableFooter>
    </DataTable>
  );
}
