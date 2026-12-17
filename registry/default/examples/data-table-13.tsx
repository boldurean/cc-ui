'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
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
import { Loader } from '@/registry/default/ui/loader';

type Server = { name: string; updates: number; step: 'rest' | 'waiting' | 'updating' };

const firstServers: Server[] = [
  { name: 'SR-110', updates: 2, step: 'rest' },
  { name: 'SR-118', updates: 5, step: 'rest' },
  { name: 'SR-220', updates: 1, step: 'rest' },
  { name: 'SR-440', updates: 3, step: 'rest' },
  { name: 'SR-460', updates: 0, step: 'rest' },
];

const updateTime = 1600;

const State = ({ updates, step }: Server) => {
  if (step === 'updating')
    return <Loader className="flex-row gap-2" label="Updating" showLabel size="compact" />;
  if (step === 'waiting') return 'Waits for its turn';
  if (updates > 0) return `${updates} ${updates === 1 ? 'update' : 'updates'}`;
  return (
    <span className="flex items-center gap-1.5 text-success-foreground">
      <CheckIcon aria-hidden="true" className="size-4" />
      Up to date
    </span>
  );
};

const column = columnsFor<Server>();

const columns = column.columns([
  column.display(pickColumn<Server>(({ name }) => name)),
  column.accessor('name', { header: 'Server', meta: { className: 'font-medium' } }),
  column.accessor('updates', {
    header: 'Updates',
    meta: { className: 'w-48 text-muted-foreground' },
    cell: ({ row }) => <State {...row.original} />,
  }),
]);

// One server after the other, so there is always one that answers.
const oneOn = (servers: Server[]): Server[] => {
  const current = servers.find(({ step }) => step === 'updating');
  const next = servers.find(({ step }) => step === 'waiting');

  return servers.map((server) => {
    if (server === current) return { ...server, updates: 0, step: 'rest' };
    return server === next ? { ...server, step: 'updating' } : server;
  });
};

const useServers = () => {
  const [servers, setServers] = useState(firstServers);
  const isBusy = servers.some(({ step }) => step !== 'rest');

  useEffect(() => {
    if (!isBusy) return undefined;
    const timer = setInterval(() => setServers(oneOn), updateTime);
    return () => clearInterval(timer);
  }, [isBusy]);

  const update = (names: readonly string[]) =>
    setServers((current) =>
      oneOn(
        current.map((server) =>
          names.includes(server.name) ? { ...server, step: 'waiting' } : server
        )
      )
    );

  return { servers, isBusy, update };
};

export function DataTable13() {
  const { servers, isBusy, update } = useServers();
  const table = useDataTable({
    data: servers,
    columns,
    enableRowSelection: ({ original }) => original.updates > 0 && original.step === 'rest',
    getRowId: ({ name }) => name,
    initialState: { rowSelection: { 'SR-110': true, 'SR-118': true } },
  });

  const start = () => {
    update(table.getSelectedRowIds());
    table.resetRowSelection(true);
  };

  return (
    <DataTable className="max-w-lg" table={table}>
      <DataTableTools
        picked={
          <>
            <DataTablePicked>{(count) => `${count} picked`}</DataTablePicked>
            <Button disabled={isBusy} onClick={start}>
              Update
            </Button>
            <DataTableUnpick />
          </>
        }
      >
        <DataTableTitle>Servers in Dublin</DataTableTitle>
      </DataTableTools>
      <DataTableRows aria-label="Servers in Dublin" />
    </DataTable>
  );
}
