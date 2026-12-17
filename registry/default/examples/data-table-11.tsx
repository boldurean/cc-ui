'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import {
  DataTable,
  DataTableFooter,
  DataTableRows,
  DataTableTitle,
  DataTableTools,
  openColumn,
} from '@/registry/default/ui/data-table';

type Spending = { name: string; day?: string; total: number; orders?: Spending[] };

const orders = [
  { supplier: 'Hartmann', name: 'Rack servers, 1U', day: '2 December', total: 6840 },
  { supplier: 'Northlink', name: 'Office switch', day: '4 December', total: 2000 },
  { supplier: 'Hartmann', name: 'Docking stations', day: '9 December', total: 1140 },
  { supplier: 'Northlink', name: 'Power cables', day: '11 December', total: 285 },
  { supplier: 'Hartmann', name: 'Fiber cables', day: '14 December', total: 1200 },
  { supplier: 'Kessler', name: 'Monitor arms', day: '15 December', total: 610 },
];

const sumOf = (list: readonly { total: number }[]) =>
  list.reduce((sum, { total }) => sum + total, 0);

const suppliers = [...new Set(orders.map(({ supplier }) => supplier))];

// One row per supplier, with its orders below. The supplier row holds their sum.
const spending: Spending[] = suppliers.map((name) => {
  const list = orders.filter(({ supplier }) => supplier === name);
  return { name, total: sumOf(list), orders: list };
});

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const column = columnsFor<Spending>();
const { cell: openButton, ...open } = openColumn<Spending>(({ name }) => name);

const columns = column.columns([
  column.display({ ...open, cell: (context) => context.row.getCanExpand() && openButton(context) }),
  column.accessor('name', {
    header: 'Supplier and order',
    cell: ({ row, getValue }) => (
      <>
        {getValue()}
        {row.subRows.length > 0 && (
          <span className="ms-2 font-normal text-muted-foreground">
            {row.subRows.length} {row.subRows.length === 1 ? 'order' : 'orders'}
          </span>
        )}
      </>
    ),
  }),
  column.accessor('day', {
    header: 'Day',
    enableSorting: false,
    meta: { className: 'text-muted-foreground' },
  }),
  column.accessor('total', {
    header: 'Total',
    meta: { className: 'text-end' },
    cell: ({ getValue }) => euros(getValue()),
  }),
]);

const groupProps = ({ orders: list }: Spending) =>
  list === undefined ? {} : { className: 'bg-muted/48 font-semibold' };

export function DataTable11() {
  const table = useDataTable({
    data: spending,
    columns,
    getSubRows: ({ orders: list }) => list,
    initialState: {
      expanded: { '0': true, '1': true },
      sorting: [{ id: 'total', desc: true }],
    },
  });

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools>
        <DataTableTitle>Spent in December</DataTableTitle>
      </DataTableTools>
      <DataTableRows aria-label="Spent in December" rowProps={groupProps} />
      <DataTableFooter className="pe-4 text-sm">
        <p className="flex-1 text-muted-foreground">{orders.length} orders</p>
        <p className="font-semibold tabular-nums">{euros(sumOf(orders))}</p>
      </DataTableFooter>
    </DataTable>
  );
}
