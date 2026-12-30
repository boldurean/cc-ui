'use client';

import type { SortingState } from '@tanstack/react-table';
import { useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  DataTable,
  DataTableCards,
  DataTableCount,
  DataTableFooter,
  DataTablePicked,
  DataTableRows,
  DataTableTitle,
  DataTableTools,
  DataTableUnpick,
  pickColumn,
} from '@/registry/default/ui/data-table';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const colors = {
  VB: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  TC: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  ML: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  FC: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  AK: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  AQ: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
};

type Laptop = {
  code: string;
  person: string;
  initials: keyof typeof colors;
  site: string;
  warranty: Date;
};

const firstLaptops: Laptop[] = [
  {
    code: 'LT-140',
    person: 'Vasilii Boldurean',
    initials: 'VB',
    site: 'Dublin',
    warranty: new Date('2027-03-11'),
  },
  {
    code: 'LT-152',
    person: 'Tim Collins',
    initials: 'TC',
    site: 'Dublin',
    warranty: new Date('2027-06-24'),
  },
  {
    code: 'LT-161',
    person: 'Michael Lever',
    initials: 'ML',
    site: 'Cork',
    warranty: new Date('2028-01-20'),
  },
  {
    code: 'LT-166',
    person: 'Fergal Coffey',
    initials: 'FC',
    site: 'Leeds',
    warranty: new Date('2028-05-06'),
  },
  {
    code: 'LT-173',
    person: 'Anton Klymko',
    initials: 'AK',
    site: 'Cork',
    warranty: new Date('2028-10-13'),
  },
  {
    code: 'LT-180',
    person: 'Anthony Quane',
    initials: 'AQ',
    site: 'Bristol',
    warranty: new Date('2028-11-10'),
  },
];

const inMonths = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const aYearLater = (day: Date) =>
  new Date(Date.UTC(day.getUTCFullYear() + 1, day.getUTCMonth(), day.getUTCDate()));

const orders = [
  { value: 'warranty up', label: 'Warranty, soonest first' },
  { value: 'warranty down', label: 'Warranty, latest first' },
  { value: 'person up', label: 'Person, A to Z' },
  { value: 'person down', label: 'Person, Z to A' },
  { value: 'site up', label: 'Site, A to Z' },
  { value: 'site down', label: 'Site, Z to A' },
];

type SortByProps = { sorting: SortingState; onSort: (sorting: SortingState) => void };

const SortBy = ({ sorting, onSort }: SortByProps) => {
  const order = sorting.map(({ id, desc }) => `${id} ${desc ? 'down' : 'up'}`).join();
  const sort = (next: string | null) => {
    const [id = '', direction] = next?.split(' ') ?? [];
    onSort([{ id, desc: direction === 'down' }]);
  };

  return (
    <Select items={orders} onValueChange={sort} value={order}>
      <SelectTrigger aria-label="Sort by" className="@xl:hidden">
        <span aria-hidden="true" className="text-muted-foreground">
          Sort by
        </span>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {orders.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
};

const Person = ({ person, initials }: Laptop) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
      <AvatarFallback className={`text-[.625rem] ${colors[initials]}`}>{initials}</AvatarFallback>
    </Avatar>
    {person}
  </span>
);

type LaptopLinesProps = {
  laptop: Laptop;
  isPicked: boolean;
  onPick: (isPicked: boolean) => void;
};

const LaptopLines = ({ laptop, isPicked, onPick }: LaptopLinesProps) => (
  <div className="flex items-center gap-3">
    <Checkbox aria-label={laptop.code} checked={isPicked} onCheckedChange={onPick} />
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{laptop.code}</p>
      <p className="text-muted-foreground text-xs leading-4">
        {laptop.person}, {laptop.site}
      </p>
    </div>
    <p className="text-end text-muted-foreground text-xs leading-4">
      Until {inMonths.format(laptop.warranty)}
    </p>
  </div>
);

const column = columnsFor<Laptop>();

const columns = column.columns([
  column.display(pickColumn<Laptop>(({ code }) => code)),
  column.accessor('code', {
    header: 'Laptop',
    enableSorting: false,
    meta: { className: 'font-medium' },
  }),
  column.accessor('person', { header: 'Person', cell: ({ row }) => <Person {...row.original} /> }),
  column.accessor('site', { header: 'Site' }),
  column.accessor(({ warranty }) => inMonths.format(warranty), {
    id: 'warranty',
    header: 'Warranty ends',
    sortFn: (a, b) => Number(a.original.warranty) - Number(b.original.warranty),
  }),
]);

export function DataTable22() {
  const [laptops, setLaptops] = useState(firstLaptops);
  const [news, setNews] = useState('');
  const table = useDataTable({
    data: laptops,
    columns,
    getRowId: ({ code }) => code,
    initialState: {
      rowSelection: { 'LT-140': true, 'LT-152': true },
      sorting: [{ id: 'warranty', desc: false }],
    },
  });

  const extend = () => {
    const picked = table.getSelectedRowIds();
    setLaptops(
      laptops.map((laptop) =>
        picked.includes(laptop.code) ? { ...laptop, warranty: aYearLater(laptop.warranty) } : laptop
      )
    );
    setNews(`${picked.length} extended by a year`);
    table.resetRowSelection(true);
  };

  return (
    <DataTable className="max-w-2xl" table={table}>
      <DataTableTools
        picked={
          <>
            <DataTablePicked>
              {(count) => (
                <>
                  {count}
                  <span className="@max-xl:hidden"> {count === 1 ? 'laptop' : 'laptops'}</span>{' '}
                  picked
                </>
              )}
            </DataTablePicked>
            <Button onClick={extend} variant="outline">
              Extend the warranty
            </Button>
            <DataTableUnpick />
          </>
        }
      >
        <DataTableTitle className="@max-xl:hidden">Laptops</DataTableTitle>
        <SortBy onSort={table.setSorting} sorting={table.state.sorting} />
      </DataTableTools>
      <div className="@max-xl:hidden">
        <DataTableRows aria-label="Laptops" />
      </div>
      <div className="@xl:hidden">
        <DataTableCards aria-label="Laptops">
          {(laptop: Laptop) => (
            <LaptopLines
              isPicked={table.getRow(laptop.code).getIsSelected()}
              laptop={laptop}
              onPick={(isPicked) => table.getRow(laptop.code).toggleSelected(isPicked)}
            />
          )}
        </DataTableCards>
      </div>
      <DataTableFooter>
        <DataTableCount noun="laptops" />
        <p aria-live="polite" className="pe-3 text-muted-foreground text-sm">
          {news}
        </p>
      </DataTableFooter>
    </DataTable>
  );
}
