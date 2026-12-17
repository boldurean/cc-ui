'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { DataTable, DataTableRows } from '@/registry/default/ui/data-table';

const sites = [
  { name: 'Dublin', racks: 24, free: 6 },
  { name: 'Leeds', racks: 12, free: 1 },
  { name: 'Bristol', racks: 8, free: 3 },
  { name: 'Cork', racks: 4, free: 0 },
];

const column = columnsFor<(typeof sites)[number]>();

const columns = column.columns([
  column.accessor('name', { header: 'Site', meta: { className: 'font-medium' } }),
  column.accessor('racks', { header: 'Racks', meta: { className: 'text-end' } }),
  column.accessor('free', { header: 'Free', meta: { className: 'text-end' } }),
]);

export function DataTable20() {
  const table = useDataTable({
    data: sites,
    columns,
    getRowId: ({ name }) => name,
    initialState: { sorting: [{ id: 'free', desc: true }] },
  });

  return (
    <DataTable className="max-w-82" table={table}>
      <DataTableRows aria-label="Free racks per site" />
    </DataTable>
  );
}
