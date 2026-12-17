'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Button } from '@/registry/default/ui/button';
import {
  DataTable,
  DataTableCount,
  DataTableFilter,
  DataTableFooter,
  DataTableRows,
  DataTableTitle,
  DataTableTools,
} from '@/registry/default/ui/data-table';

const ports = [
  { port: 1, room: 'Office 1', device: 'Laptop', speed: 1000 },
  { port: 2, room: 'Office 1', device: 'Printer', speed: 100 },
  { port: 3, room: 'Office 2', device: 'Laptop', speed: 1000 },
  { port: 4, room: 'Office 2', device: 'Phone', speed: 100 },
  { port: 5, room: 'Meeting room', device: 'Wi-Fi point', speed: 1000 },
  { port: 6, room: 'Meeting room', device: 'Phone', speed: 100 },
];

type Port = (typeof ports)[number];

const column = columnsFor<Port>();

const columns = column.columns([
  column.accessor('port', { header: 'Port', meta: { className: 'font-medium' } }),
  column.accessor('room', { header: 'Room' }),
  column.accessor('device', { header: 'Device' }),
  column.accessor('speed', {
    header: 'Mbit/s',
    meta: { className: 'text-end' },
    cell: ({ getValue }) => getValue().toLocaleString('en'),
  }),
]);

// Tabs between the cells, so a spreadsheet puts each one into a column of its own.
const asText = (rows: readonly Port[]) =>
  [
    ['Port', 'Room', 'Device', 'Mbit/s'],
    ...rows.map(({ port, room, device, speed }) => [port, room, device, speed]),
  ]
    .map((cells) => cells.join('\t'))
    .join('\n');

export function DataTable18() {
  const [copied, setCopied] = useState('');
  const table = useDataTable({ data: ports, columns, getRowId: ({ port }) => String(port) });
  const text = asText(table.getSortedRowModel().rows.map(({ original }) => original));
  const copy = () => {
    void navigator.clipboard.writeText(text);
    setCopied(text);
  };

  return (
    <DataTable className="max-w-lg" table={table}>
      <DataTableTools>
        <DataTableTitle>Office switch</DataTableTitle>
        <DataTableFilter column="room" />
        <DataTableFilter column="device" />
        <Button
          icon={
            copied === text ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />
          }
          onClick={copy}
          variant="outline"
        >
          <span aria-live="polite">{copied === text ? 'Copied' : 'Copy rows'}</span>
        </Button>
      </DataTableTools>
      <DataTableRows aria-label="Ports of the office switch" />
      <DataTableFooter>
        <DataTableCount noun="ports" />
      </DataTableFooter>
    </DataTable>
  );
}
