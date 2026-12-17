'use client';

import { useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Button } from '@/registry/default/ui/button';
import {
  DataTable,
  DataTablePicked,
  DataTableRows,
  DataTableTitle,
  DataTableTools,
  DataTableUnpick,
  pickColumn,
} from '@/registry/default/ui/data-table';

const firstOrders = [
  { id: 'PO-48221', what: '12 power cable sets', who: 'Michael Lever', total: 150 },
  { id: 'PO-48224', what: 'GPU server, 4U', who: 'Fergal Coffey', total: 38_000 },
  { id: 'PO-48225', what: '4 monitors, 27 inch', who: 'Anthony Quane', total: 920 },
  { id: 'PO-48226', what: '200 fiber cables, 3 m', who: 'Tim Collins', total: 1200 },
];

type Order = (typeof firstOrders)[number];

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const sumOf = (orders: readonly Order[]) => orders.reduce((sum, { total }) => sum + total, 0);

const column = columnsFor<Order>();

const columns = column.columns([
  column.display(pickColumn<Order>(({ what }) => what)),
  column.accessor('what', {
    header: 'Order',
    cell: ({ row: { original } }) => (
      <div className="leading-5">
        <p className="font-medium">{original.what}</p>
        <p className="text-muted-foreground text-xs leading-4">{original.id}</p>
      </div>
    ),
  }),
  column.accessor('who', {
    header: 'Asked by',
    meta: { className: 'text-muted-foreground @max-lg:hidden' },
  }),
  column.accessor('total', {
    header: 'Total',
    meta: { className: 'text-end' },
    cell: ({ getValue }) => euros(getValue()),
  }),
]);

export function DataTable16() {
  const [orders, setOrders] = useState(firstOrders);
  const table = useDataTable({
    data: orders,
    columns,
    getRowId: ({ id }) => id,
    initialState: { rowSelection: { 'PO-48225': true, 'PO-48226': true } },
  });
  const ids = table.getSelectedRowIds();
  const picked = orders.filter(({ id }) => ids.includes(id));

  const approve = () => {
    setOrders(orders.filter((order) => !picked.includes(order)));
    table.resetRowSelection(true);
  };

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools
        picked={
          <>
            <DataTablePicked>
              {(count) => (
                <>
                  {count} picked{' '}
                  <span className="ms-1 font-normal text-muted-foreground">
                    {euros(sumOf(picked))}
                  </span>
                </>
              )}
            </DataTablePicked>
            <Button onClick={approve}>Approve</Button>
            <DataTableUnpick />
          </>
        }
      >
        <DataTableTitle>Orders that wait for you</DataTableTitle>
      </DataTableTools>
      <DataTableRows
        aria-label="Orders that wait for you"
        empty={
          <p className="px-4 py-10 text-center text-muted-foreground text-sm">
            Nothing waits for you
          </p>
        }
      />
    </DataTable>
  );
}
