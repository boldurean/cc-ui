'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Badge } from '@/registry/default/ui/badge';
import {
  DataTable,
  DataTableCount,
  DataTableFooter,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';
import { Tabs, TabsList, TabsTab } from '@/registry/default/ui/tabs';

const me = 'Fergal Coffey';

const orders = [
  { id: 'PO-48226', what: '200 fiber cables', who: me, state: 'Waits for a quote' },
  { id: 'PO-48224', what: 'GPU server, 4U', who: me, state: 'Waits for approval' },
  { id: 'PO-48222', what: '40 power cables', who: 'Tim Collins', state: 'On its way' },
  { id: 'PO-48219', what: '12 docking stations', who: 'Michael Lever', state: 'Late' },
  { id: 'PO-48215', what: '2 office switches', who: me, state: 'Late' },
  { id: 'PO-48213', what: '240 patch cables', who: 'Tim Collins', state: 'On its way' },
];

type Order = (typeof orders)[number];

// A view is a name for filters that people would set again every morning.
const views = [
  { value: 'all', label: 'All', filters: [] },
  { value: 'mine', label: 'Mine', filters: [{ id: 'who', value: [me] }] },
  { value: 'late', label: 'Late', filters: [{ id: 'state', value: ['Late'] }] },
];

const tones = { Late: 'error', 'On its way': 'info' } as const;

const column = columnsFor<Order>();

const columns = column.columns([
  column.accessor('id', { header: 'Order', meta: { className: 'font-medium' } }),
  column.accessor('what', { header: 'What' }),
  column.accessor('who', { header: 'Asked by', meta: { className: 'text-muted-foreground' } }),
  column.accessor('state', {
    header: 'State',
    cell: ({ getValue }) => (
      <Badge variant={tones[getValue() as keyof typeof tones] ?? 'warning'}>{getValue()}</Badge>
    ),
  }),
]);

export function DataTable6() {
  const table = useDataTable({
    data: orders,
    columns,
    getRowId: ({ id }) => id,
    initialState: { columnFilters: [{ id: 'who', value: [me] }] },
  });
  const show = (view: string) =>
    table.setColumnFilters(views.find(({ value }) => value === view)?.filters ?? []);

  return (
    <DataTable className="max-w-3xl" table={table}>
      <DataTableTools className="justify-between">
        <Tabs className="w-auto" defaultValue="mine" onValueChange={show}>
          <TabsList aria-label="Views">
            {views.map(({ value, label }) => (
              <TabsTab key={value} value={value}>
                {label}
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
        <DataTableSearch placeholder="Search orders" />
      </DataTableTools>
      <DataTableRows aria-label="Orders" />
      <DataTableFooter>
        <DataTableCount noun="orders" />
      </DataTableFooter>
    </DataTable>
  );
}
