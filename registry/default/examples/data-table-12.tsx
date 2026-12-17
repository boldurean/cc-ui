'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import {
  DataTable,
  DataTableCount,
  DataTableFilter,
  DataTableFooter,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';

const licenses = [
  { name: 'Mail and calendar', team: 'Everybody', seats: 68, price: 6 },
  { name: 'Remote support', team: 'Service desk', seats: 6, price: 38 },
  { name: 'Ticket system', team: 'Service desk', seats: 9, price: 24 },
  { name: 'Network monitoring', team: 'Field engineers', seats: 5, price: 42 },
  { name: 'Rack planner', team: 'Field engineers', seats: 4, price: 15 },
  { name: 'Order system', team: 'Purchasing', seats: 3, price: 55 },
];

type License = (typeof licenses)[number];

const costOf = ({ seats, price }: License) => seats * price;
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const column = columnsFor<License>();

const columns = column.columns([
  column.accessor('name', { header: 'License', meta: { className: 'font-medium' } }),
  column.accessor('team', { header: 'Team', meta: { className: 'text-muted-foreground' } }),
  column.accessor('seats', { header: 'People', meta: { className: 'text-end' } }),
  column.accessor(costOf, {
    id: 'cost',
    header: 'Per month',
    meta: { className: 'text-end' },
    cell: ({ getValue }) => euros(getValue()),
  }),
]);

export function DataTable12() {
  const table = useDataTable({
    data: licenses,
    columns,
    getRowId: ({ name }) => name,
    initialState: {
      columnFilters: [{ id: 'team', value: ['Service desk', 'Field engineers'] }],
      sorting: [{ id: 'cost', desc: true }],
    },
  });
  const perMonth = table
    .getFilteredRowModel()
    .rows.reduce((sum, { original }) => sum + costOf(original), 0);

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools>
        <DataTableSearch placeholder="Search licenses" />
        <DataTableFilter column="team" />
      </DataTableTools>
      <DataTableRows aria-label="Licenses" />
      <DataTableFooter className="pe-4">
        <DataTableCount noun="licenses" />
        <p aria-live="polite" className="font-semibold text-sm tabular-nums">
          {euros(perMonth)} per month
        </p>
      </DataTableFooter>
    </DataTable>
  );
}
