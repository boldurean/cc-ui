'use client';

import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  DataTable,
  DataTableColumns,
  DataTableCount,
  DataTableFooter,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';

const colors = {
  VB: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  TC: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  ML: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  FC: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  AK: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
};

type Laptop = {
  code: string;
  person: string;
  initials: keyof typeof colors;
  site: string;
  serial: string;
  bought: Date;
  warranty: Date;
};

const laptops: Laptop[] = [
  {
    code: 'LT-140',
    person: 'Vasilii Boldurean',
    initials: 'VB',
    site: 'Dublin',
    serial: '5CG4120XKP',
    bought: new Date('2024-03-11'),
    warranty: new Date('2027-03-11'),
  },
  {
    code: 'LT-152',
    person: 'Tim Collins',
    initials: 'TC',
    site: 'Dublin',
    serial: '5CG4261RTM',
    bought: new Date('2024-06-24'),
    warranty: new Date('2027-06-24'),
  },
  {
    code: 'LT-161',
    person: 'Michael Lever',
    initials: 'ML',
    site: 'Cork',
    serial: '5CG5037QBN',
    bought: new Date('2025-01-20'),
    warranty: new Date('2028-01-20'),
  },
  {
    code: 'LT-166',
    person: 'Fergal Coffey',
    initials: 'FC',
    site: 'Leeds',
    serial: '5CG5194WDL',
    bought: new Date('2025-05-06'),
    warranty: new Date('2028-05-06'),
  },
  {
    code: 'LT-173',
    person: 'Anton Klymko',
    initials: 'AK',
    site: 'Cork',
    serial: '5CG5412HZC',
    bought: new Date('2025-10-13'),
    warranty: new Date('2028-10-13'),
  },
];

const inMonths = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

const Person = ({ person, initials }: Laptop) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
      <AvatarFallback className={`text-[.625rem] ${colors[initials]}`}>{initials}</AvatarFallback>
    </Avatar>
    {person}
  </span>
);

const column = columnsFor<Laptop>();

const dayColumn = (id: 'bought' | 'warranty', header: string) =>
  column.accessor((laptop) => inMonths.format(laptop[id]), {
    id,
    header,
    sortFn: (a, b) => Number(a.original[id]) - Number(b.original[id]),
  });

const columns = column.columns([
  column.accessor('code', {
    header: 'Laptop',
    enableHiding: false,
    meta: { className: 'font-medium' },
  }),
  column.accessor('person', { header: 'Person', cell: ({ row }) => <Person {...row.original} /> }),
  column.accessor('site', { header: 'Site' }),
  column.accessor('serial', { header: 'Serial number', enableSorting: false }),
  dayColumn('bought', 'Bought'),
  dayColumn('warranty', 'Warranty ends'),
]);

export function DataTable17() {
  const table = useDataTable({
    data: laptops,
    columns,
    getRowId: ({ code }) => code,
    initialState: {
      columnVisibility: { site: false, serial: false, bought: false },
      sorting: [{ id: 'warranty', desc: false }],
    },
  });

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools className="justify-between">
        <DataTableSearch placeholder="Search laptops" />
        <DataTableColumns />
      </DataTableTools>
      <DataTableRows aria-label="Laptops" />
      <DataTableFooter>
        <DataTableCount noun="laptops" />
      </DataTableFooter>
    </DataTable>
  );
}
