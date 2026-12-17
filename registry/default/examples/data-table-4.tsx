'use client';

import { useEffect, useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import {
  DataTable,
  DataTableCount,
  DataTableFooter,
  DataTableLoading,
  DataTablePages,
  DataTableRows,
} from '@/registry/default/ui/data-table';

const pageSize = 4;
const rowCount = 162;
const names = ['Patch cables', 'Docking stations', 'Laptops', 'Fiber cables', 'Monitors'];
const suppliers = ['Hartmann', 'Northlink', 'Hartmann'];

type Order = { id: string; name: string; supplier: string };

// Stands in for a server, which sends one page at a time.
const pageOf = (pageIndex: number): Order[] =>
  Array.from({ length: Math.min(pageSize, rowCount - pageIndex * pageSize) }, (_, place) => {
    const number = pageIndex * pageSize + place;
    return {
      id: `PO-${48226 - number}`,
      name: names.at(number % names.length) ?? '',
      supplier: suppliers.at(number % suppliers.length) ?? '',
    };
  });

const column = columnsFor<Order>();

const columns = column.columns([
  column.accessor('id', { header: 'Order', meta: { className: 'font-medium' } }),
  column.accessor('name', { header: 'What' }),
  column.accessor('supplier', { header: 'Supplier' }),
]);

export function DataTable4() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize });
  const [page, setPage] = useState({ pageIndex: 0, orders: pageOf(0) });
  const { pageIndex } = pagination;
  const table = useDataTable({
    data: page.orders,
    columns,
    enableSorting: false,
    getRowId: ({ id }) => id,
    manualPagination: true,
    onPaginationChange: setPagination,
    rowCount,
    state: { pagination },
  });

  useEffect(() => {
    const answer = setTimeout(() => setPage({ pageIndex, orders: pageOf(pageIndex) }), 900);
    return () => clearTimeout(answer);
  }, [pageIndex]);

  return (
    <DataTable className="max-w-2xl" table={table}>
      {page.pageIndex === pageIndex ? (
        <DataTableRows aria-label="Orders" />
      ) : (
        <DataTableLoading aria-label="Orders" rows={pageSize} />
      )}
      <DataTableFooter>
        <DataTableCount noun="orders" />
        <DataTablePages />
      </DataTableFooter>
    </DataTable>
  );
}
