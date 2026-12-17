'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import {
  DataTable,
  DataTableCount,
  DataTableFooter,
  DataTablePages,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';

type Part = { code: string; name: string; stock: number };

const column = columnsFor<Part>();

const columns = column.columns([
  column.accessor('name', { header: 'Part' }),
  column.accessor('stock', { header: 'In stock', meta: { className: 'text-end' } }),
]);

export const Parts = ({ parts }: { parts: Part[] }) => {
  const table = useDataTable({
    data: parts,
    columns,
    getRowId: ({ code }) => code,
    pageSize: 20,
  });

  return (
    <DataTable table={table}>
      <DataTableTools>
        <DataTableSearch placeholder="Search parts" />
      </DataTableTools>
      <DataTableRows aria-label="Parts" />
      <DataTableFooter>
        <DataTableCount noun="parts" />
        <DataTablePages />
      </DataTableFooter>
    </DataTable>
  );
};
