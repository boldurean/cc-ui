'use client';

import { useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Button } from '@/registry/default/ui/button';
import {
  DataTable,
  DataTablePicked,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
  DataTableUnpick,
  pickColumn,
} from '@/registry/default/ui/data-table';

const firstLaptops = [
  { code: 'LT-140', person: 'Tim Collins', site: 'Dublin' },
  { code: 'LT-152', person: 'Michael Lever', site: 'Dublin' },
  { code: 'LT-161', person: 'Nobody', site: 'Dublin' },
  { code: 'LT-166', person: 'Nobody', site: 'Dublin' },
  { code: 'LT-173', person: 'Anton Klymko', site: 'Cork' },
];

type Laptop = (typeof firstLaptops)[number];

const column = columnsFor<Laptop>();

const columns = column.columns([
  column.display(pickColumn<Laptop>(({ code }) => code)),
  column.accessor('code', { header: 'Laptop', meta: { className: 'font-medium' } }),
  column.accessor('person', { header: 'Person' }),
  column.accessor('site', { header: 'Site' }),
]);

export function DataTable2() {
  const [laptops, setLaptops] = useState(firstLaptops);
  const table = useDataTable({
    data: laptops,
    columns,
    getRowId: ({ code }) => code,
    initialState: { rowSelection: { 'LT-161': true, 'LT-166': true } },
  });

  const moveToCork = () => {
    const picked = table.getSelectedRowIds();
    setLaptops(
      laptops.map((laptop) => (picked.includes(laptop.code) ? { ...laptop, site: 'Cork' } : laptop))
    );
    table.resetRowSelection(true);
  };

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools
        picked={
          <>
            <DataTablePicked>
              {(count) => `${count} ${count === 1 ? 'laptop' : 'laptops'} picked`}
            </DataTablePicked>
            <Button onClick={moveToCork} variant="outline">
              Move to Cork
            </Button>
            <DataTableUnpick />
          </>
        }
      >
        <DataTableSearch placeholder="Search laptops" />
      </DataTableTools>
      <DataTableRows aria-label="Laptops" />
    </DataTable>
  );
}
