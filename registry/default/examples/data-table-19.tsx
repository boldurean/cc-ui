'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Badge } from '@/registry/default/ui/badge';
import {
  DataTable,
  DataTableCount,
  DataTableFilter,
  DataTableFooter,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
  headerStays,
} from '@/registry/default/ui/data-table';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

// Last night's backup: one server after the other, seven minutes apart.
const slow = ['SR-112', 'SR-118'];
const failed = 'SR-121';

const resultOf = (server: string) => {
  if (server === failed) return 'Failed';
  return slow.includes(server) ? 'Slow' : 'Done';
};

const backups = Array.from({ length: 24 }, (_, place) => {
  const server = `SR-${101 + place}`;
  const minutes = 65 + place * 7;
  return {
    server,
    time: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`,
    result: resultOf(server),
  };
});

const tones = { Done: 'success', Slow: 'warning', Failed: 'error' } as const;

const column = columnsFor<(typeof backups)[number]>();

const columns = column.columns([
  column.accessor('time', { header: 'Started', meta: { className: 'text-muted-foreground' } }),
  column.accessor('server', { header: 'Server', meta: { className: 'font-medium' } }),
  column.accessor('result', {
    header: 'Result',
    meta: { className: 'text-end' },
    cell: ({ getValue }) => (
      <Badge variant={tones[getValue() as keyof typeof tones]}>{getValue()}</Badge>
    ),
  }),
]);

export function DataTable19() {
  const table = useDataTable({ data: backups, columns, getRowId: ({ server }) => server });

  return (
    <DataTable className="max-w-md" table={table}>
      <DataTableTools>
        <DataTableSearch placeholder="Search last night’s backup" />
        <DataTableFilter choices={['Failed', 'Slow', 'Done']} column="result" />
      </DataTableTools>
      <DataTableRows
        aria-label="Last night’s backup"
        className={headerStays}
        render={<ScrollArea className="h-72" />}
      />
      <DataTableFooter>
        <DataTableCount noun="servers" />
      </DataTableFooter>
    </DataTable>
  );
}
