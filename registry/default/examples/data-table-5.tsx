'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Badge } from '@/registry/default/ui/badge';
import {
  DataTable,
  DataTableCount,
  DataTableFilter,
  DataTableFooter,
  DataTableReset,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';

// Minutes since the ticket came in.
const tickets = [
  {
    title: 'No network on floor 2',
    site: 'Cork',
    priority: 'Urgent',
    who: 'Anthony Quane',
    age: 12,
  },
  {
    title: 'Server SR-440 is slow',
    site: 'Dublin',
    priority: 'Urgent',
    who: 'Tim Collins',
    age: 60,
  },
  {
    title: 'Laptop does not start',
    site: 'Dublin',
    priority: 'High',
    who: 'Michael Lever',
    age: 180,
  },
  { title: 'No Wi-Fi in Hall 2', site: 'Dublin', priority: 'High', who: 'Nobody yet', age: 300 },
  {
    title: 'Second screen stays black',
    site: 'Leeds',
    priority: 'High',
    who: 'Anthony Quane',
    age: 1440,
  },
  {
    title: 'Printer takes no paper',
    site: 'Leeds',
    priority: 'Normal',
    who: 'Nobody yet',
    age: 1500,
  },
  {
    title: 'New docking station',
    site: 'Dublin',
    priority: 'Normal',
    who: 'Michael Lever',
    age: 2880,
  },
  { title: 'Door card is lost', site: 'Cork', priority: 'Normal', who: 'Anthony Quane', age: 2900 },
  { title: 'Longer monitor cable', site: 'Leeds', priority: 'Low', who: 'Nobody yet', age: 4320 },
];

type Ticket = (typeof tickets)[number];

const priorities = ['Urgent', 'High', 'Normal', 'Low'];
const tones = { Urgent: 'error', High: 'warning' } as const;
const toneOf = (priority: string) => tones[priority as keyof typeof tones] ?? 'secondary';

const ageOf = (minutes: number) => {
  if (minutes < 60) return `${minutes} min`;
  return minutes < 1440 ? `${Math.round(minutes / 60)} h` : `${Math.floor(minutes / 1440)} d`;
};

const column = columnsFor<Ticket>();

const columns = column.columns([
  column.accessor('title', { header: 'Ticket', meta: { className: 'font-medium' } }),
  column.accessor('site', { header: 'Site', meta: { className: 'text-muted-foreground' } }),
  column.accessor('priority', {
    header: 'Priority',
    sortFn: (a, b) =>
      priorities.indexOf(a.original.priority) - priorities.indexOf(b.original.priority),
    cell: ({ getValue }) => <Badge variant={toneOf(getValue())}>{getValue()}</Badge>,
  }),
  column.accessor('who', { header: 'Who' }),
  column.accessor('age', {
    header: 'Open for',
    meta: { className: 'text-end' },
    cell: ({ getValue }) => ageOf(getValue()),
  }),
]);

export function DataTable5() {
  const table = useDataTable({
    data: tickets,
    columns,
    getRowId: ({ title }) => title,
    initialState: { columnFilters: [{ id: 'priority', value: ['Urgent', 'High'] }] },
  });

  return (
    <DataTable className="max-w-3xl" table={table}>
      <DataTableTools>
        <DataTableSearch placeholder="Search tickets" />
        <DataTableFilter choices={priorities} column="priority" />
        <DataTableFilter column="site" />
        <DataTableFilter column="who" />
      </DataTableTools>
      <DataTableRows aria-label="Open tickets" />
      <DataTableFooter>
        <DataTableCount noun="tickets" />
        <DataTableReset />
      </DataTableFooter>
    </DataTable>
  );
}
