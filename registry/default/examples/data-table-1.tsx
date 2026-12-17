'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Badge } from '@/registry/default/ui/badge';
import {
  DataTable,
  DataTableColumns,
  DataTableCount,
  DataTableFilter,
  DataTableFooter,
  DataTablePages,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';

const parts = [
  { code: 'CN-018', name: 'Cage nuts, 100', kind: 'Mounting', site: 'Dublin', stock: 2410 },
  { code: 'DK-040', name: 'Docking station', kind: 'Workplace', site: 'Dublin', stock: 24 },
  { code: 'PC-204', name: 'Patch cable, 3 m', kind: 'Cables', site: 'Leeds', stock: 340 },
  { code: 'SD-018', name: 'SSD, 960 GB', kind: 'Storage', site: 'Leeds', stock: 18 },
  { code: 'FC-210', name: 'Fiber cable, 3 m', kind: 'Cables', site: 'Dublin', stock: 96 },
  { code: 'PW-112', name: 'Power cable set', kind: 'Cables', site: 'Cork', stock: 40 },
  { code: 'RK-220', name: 'Rail kit, 2U', kind: 'Mounting', site: 'Bristol', stock: 12 },
  { code: 'RK-300', name: 'Rail kit, 1U', kind: 'Mounting', site: 'Dublin', stock: 0 },
  { code: 'LT-140', name: 'Laptop, 14 inch', kind: 'Workplace', site: 'Cork', stock: 8 },
  { code: 'MN-027', name: 'Monitor, 27 inch', kind: 'Workplace', site: 'Leeds', stock: 31 },
  { code: 'HD-004', name: 'Hard disk, 4 TB', kind: 'Storage', site: 'Bristol', stock: 22 },
];

const column = columnsFor<(typeof parts)[number]>();

const columns = column.columns([
  column.accessor('name', {
    header: 'Part',
    enableHiding: false,
    cell: ({ row }) => (
      <>
        <span className="font-medium">{row.original.name}</span>
        <span className="ms-2 text-muted-foreground">{row.original.code}</span>
      </>
    ),
  }),
  column.accessor('kind', { header: 'Kind', meta: { className: 'text-muted-foreground' } }),
  column.accessor('site', { header: 'Site' }),
  column.accessor('stock', {
    header: 'In stock',
    meta: { className: 'text-end' },
    cell: ({ getValue }) =>
      getValue() === 0 ? <Badge variant="error">None left</Badge> : getValue().toLocaleString('en'),
  }),
]);

export function DataTable1() {
  const table = useDataTable({
    data: parts,
    columns,
    getRowId: ({ code }) => code,
    pageSize: 6,
  });

  return (
    <DataTable className="max-w-3xl" table={table}>
      <DataTableTools>
        <DataTableSearch placeholder="Search parts" />
        <DataTableFilter column="kind" />
        <DataTableFilter column="site" />
        <DataTableColumns className="ms-auto" />
      </DataTableTools>
      <DataTableRows aria-label="Parts" />
      <DataTableFooter>
        <DataTableCount noun="parts" />
        <DataTablePages />
      </DataTableFooter>
    </DataTable>
  );
}
