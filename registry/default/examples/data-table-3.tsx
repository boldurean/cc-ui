'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Badge } from '@/registry/default/ui/badge';
import {
  DataTable,
  DataTableCount,
  DataTableFooter,
  DataTableRows,
  openColumn,
} from '@/registry/default/ui/data-table';

const orders = [
  {
    id: 'PO-48213',
    supplier: 'Hartmann',
    state: 'On its way',
    lines: [
      { name: 'Patch cable, 3 m', pieces: 240 },
      { name: 'Cage nuts, 100', pieces: 2 },
    ],
  },
  {
    id: 'PO-48215',
    supplier: 'Northlink',
    state: 'On its way',
    lines: [{ name: 'Office switch, 48 ports', pieces: 2 }],
  },
  {
    id: 'PO-48219',
    supplier: 'Hartmann',
    state: 'Arrived',
    lines: [{ name: 'Docking station', pieces: 12 }],
  },
];

type Order = (typeof orders)[number];

const column = columnsFor<Order>();

const columns = column.columns([
  column.display(openColumn<Order>(({ id }) => id)),
  column.accessor('id', { header: 'Order', meta: { className: 'font-medium' } }),
  column.accessor('supplier', { header: 'Supplier' }),
  column.accessor('state', {
    header: 'State',
    meta: { className: 'text-end' },
    cell: ({ getValue }) => (
      <Badge variant={getValue() === 'Arrived' ? 'success' : 'info'}>{getValue()}</Badge>
    ),
  }),
]);

const linesOf = ({ lines }: Order) => (
  <ul className="flex flex-col gap-2 py-3 ps-12.5 pe-4 text-sm">
    {lines.map(({ name, pieces }) => (
      <li className="flex justify-between gap-4" key={name}>
        {name}
        <span className="text-muted-foreground tabular-nums">{pieces} pieces</span>
      </li>
    ))}
  </ul>
);

export function DataTable3() {
  const table = useDataTable({
    data: orders,
    columns,
    getRowId: ({ id }) => id,
    initialState: { expanded: { 'PO-48213': true } },
  });

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableRows aria-label="Orders" details={linesOf} />
      <DataTableFooter>
        <DataTableCount noun="orders" />
      </DataTableFooter>
    </DataTable>
  );
}
