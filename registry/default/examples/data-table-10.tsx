'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import {
  DataTable,
  DataTableRows,
  DataTableTitle,
  DataTableTools,
  firstColumnStays,
} from '@/registry/default/ui/data-table';

// The newest month comes first, as that is the one people ask about.
const months = ['Dec', 'Nov', 'Oct', 'Sep', 'Aug', 'Jul', 'Jun', 'May', 'Apr', 'Mar', 'Feb', 'Jan'];
const limit = 6;

const racks = [
  { name: 'Rack A6', power: [4.8, 4.6, 4.2, 4.3, 4.1, 4.1, 4, 3.9, 3.5, 3.4, 3.2, 3.2] },
  { name: 'Rack A7', power: [6.4, 6.2, 5.9, 3.1, 3, 3, 3, 3, 2.9, 2.9, 2.8, 2.8] },
  { name: 'Rack B4', power: [4.9, 4.8, 4.9, 4.9, 4.8, 4.9, 4.8, 4.9, 4.9, 4.8, 4.8, 4.9] },
  { name: 'Rack D2', power: [7.5, 6.8, 6.1, 5.6, 5.2, 5, 4.8, 4.6, 4.4, 4.3, 4.1, 4] },
];

const column = columnsFor<(typeof racks)[number]>();

const Power = ({ value }: { value: number }) =>
  value > limit ? (
    <span className="-mx-1.5 rounded-md bg-warning/12 px-1.5 py-0.5 font-semibold text-warning-foreground">
      {value.toFixed(1)}
      <span className="sr-only">, above the limit</span>
    </span>
  ) : (
    value.toFixed(1)
  );

const columns = column.columns([
  column.accessor('name', { header: 'Rack', meta: { className: 'font-medium' } }),
  ...months.map((month, place) =>
    column.accessor(({ power }) => power.at(place) ?? 0, {
      id: month,
      header: month,
      meta: { className: 'text-end ps-6' },
      cell: ({ getValue }) => <Power value={getValue()} />,
    })
  ),
]);

export function DataTable10() {
  const table = useDataTable({
    data: racks,
    columns,
    getRowId: ({ name }) => name,
    initialState: { sorting: [{ id: 'Dec', desc: true }] },
  });

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools>
        <DataTableTitle>Power per rack, in kW</DataTableTitle>
        <p className="pe-3 text-muted-foreground text-sm">Above {limit}.0 is marked</p>
      </DataTableTools>
      <DataTableRows aria-label="Power per rack, in kW" className={firstColumnStays} />
    </DataTable>
  );
}
