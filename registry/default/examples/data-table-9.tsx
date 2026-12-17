'use client';

import { useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Button } from '@/registry/default/ui/button';
import { DataTable, DataTableRows, openColumn } from '@/registry/default/ui/data-table';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

type Server = { name: string; place: string; backups: number; databases: number; logs: number };

const firstServers: Server[] = [
  { name: 'SR-440', place: 'Rack D2', backups: 64, databases: 19, logs: 8 },
  { name: 'SR-118', place: 'Rack A7', backups: 31, databases: 38, logs: 5 },
  { name: 'SR-220', place: 'Rack B4', backups: 22, databases: 36, logs: 4 },
  { name: 'SR-110', place: 'Rack A6', backups: 12, databases: 21, logs: 5 },
];

const almostFull = 90;
const keptBackups = 18;
const useOf = ({ backups, databases, logs }: Server) => backups + databases + logs;

const column = columnsFor<Server>();

const DiskUse = ({ name, used }: { name: string; used: number }) => (
  <div className="flex items-center gap-3">
    <Meter aria-label={`Disk of ${name}`} className="w-28 @max-md:w-14" value={used}>
      <MeterTrack className="h-1.5 rounded-full">
        <MeterIndicator
          className={`rounded-full ${used >= almostFull ? 'bg-warning' : 'bg-muted-foreground/72'}`}
        />
      </MeterTrack>
    </Meter>
    <span className={`w-9 text-end ${used >= almostFull ? 'font-semibold' : ''}`}>{used}%</span>
  </div>
);

const columns = column.columns([
  column.display(openColumn<Server>(({ name }) => name)),
  column.accessor('name', { header: 'Server', meta: { className: 'font-medium' } }),
  column.accessor('place', { header: 'Place', meta: { className: 'text-muted-foreground' } }),
  column.accessor(useOf, {
    id: 'used',
    header: 'Disk in use',
    cell: ({ row, getValue }) => <DiskUse name={row.original.name} used={getValue()} />,
  }),
]);

const Fact = ({ name, value }: { name: string; value: string }) => (
  <div>
    <dt className="text-muted-foreground text-xs leading-4">{name}</dt>
    <dd className="font-semibold tabular-nums">{value}</dd>
  </div>
);

type ShareProps = { server: Server; onClean: () => void };

const Shares = ({ server: { backups, databases, logs }, onClean }: ShareProps) => (
  <div className="flex flex-wrap items-center gap-x-8 gap-y-3 py-4 ps-12.5 pe-4 text-sm">
    <dl className="flex gap-8 @max-md:gap-5">
      <Fact name="Backups" value={`${backups}%`} />
      <Fact name="Databases" value={`${databases}%`} />
      <Fact name="Logs" value={`${logs}%`} />
    </dl>
    {backups > keptBackups && (
      <Button className="@md:ms-auto" onClick={onClean} variant="outline">
        Delete old backups
      </Button>
    )}
  </div>
);

export function DataTable9() {
  const [servers, setServers] = useState(firstServers);
  const table = useDataTable({
    data: servers,
    columns,
    getRowId: ({ name }) => name,
    initialState: { expanded: { 'SR-440': true }, sorting: [{ id: 'used', desc: true }] },
  });
  const clean = (name: string) =>
    setServers(
      servers.map((server) => (server.name === name ? { ...server, backups: keptBackups } : server))
    );
  const details = (server: Server) => <Shares onClean={() => clean(server.name)} server={server} />;

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableRows aria-label="Servers in Dublin" details={details} />
    </DataTable>
  );
}
