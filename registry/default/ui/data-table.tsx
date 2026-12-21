'use client';

// TanStack Table finds, sorts and counts, our own parts draw. The tools stand in the gray frame, as the
// header of a Card does (owner, 17 December 2026, round 1 · A).
//
// The parts below read the table through its methods. The React Compiler cannot see such a read and
// would keep an old answer, so those parts opt out of it with 'use no memo'.

import type { CellContext, HeaderContext, RowData } from '@tanstack/react-table';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Columns3Icon,
  PlusIcon,
  SearchIcon,
  XIcon,
} from 'lucide-react';
import { createContext, Fragment, type ReactNode, use, useRef } from 'react';
import type * as React from 'react';
import { cn } from 'cn';
import {
  type CountWords,
  choicesOf,
  countWords,
  type DataTableFeatures,
  type DataTableInstance,
  filterWords,
  rangeOf,
  toggled,
} from '@/registry/default/lib/data-table';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Menu, MenuCheckboxItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Skeleton } from '@/registry/default/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

type ButtonProps = React.ComponentProps<typeof Button>;

// One context serves tables with any kind of row. The parts that hand rows out take their type from
// the function they get.
// oxlint-disable-next-line typescript/no-explicit-any
type AnyTable = DataTableInstance<any>;

const DataTableContext = createContext<AnyTable | null>(null);

export const useDataTableContext = (): AnyTable => {
  const table = use(DataTableContext);
  if (table === null) throw new Error('The parts of a data table stand inside DataTable.');
  return table;
};

export type DataTableProps<Row extends RowData> = React.ComponentProps<'div'> & {
  table: DataTableInstance<Row>;
};

export function DataTable<Row extends RowData>({
  table,
  className,
  ...props
}: DataTableProps<Row>): React.ReactElement {
  return (
    <DataTableContext value={table as unknown as AnyTable}>
      <Frame className={cn('@container w-full', className)} {...props} />
    </DataTableContext>
  );
}

export type DataTableToolsProps = React.ComponentProps<'div'> & {
  /** What people can do with the picked rows. It stands in place of the tools while some are picked. */
  picked?: ReactNode;
};

export function DataTableTools({
  picked,
  className,
  children,
  ...props
}: DataTableToolsProps): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();
  const hasPicked = picked !== undefined && table.getSelectedRowIds().length > 0;

  return (
    <FrameHeader
      className={cn('min-h-11 flex-row flex-wrap items-center gap-2 px-1 pt-1 pb-2', className)}
      data-slot="data-table-tools"
      {...props}
    >
      {hasPicked ? picked : children}
    </FrameHeader>
  );
}

/** A title, or any words at the start of the tools. */
export function DataTableTitle({
  className,
  ...props
}: React.ComponentProps<'p'>): React.ReactElement {
  return (
    <p
      className={cn('flex-1 ps-3 font-semibold text-sm', className)}
      data-slot="data-table-title"
      {...props}
    />
  );
}

export type DataTableSearchProps = Omit<
  React.ComponentProps<typeof InputGroupInput>,
  'onValueChange' | 'value'
> & {
  /** Says what it looks through, such as Search tickets. Screen readers get it as the name. */
  placeholder: string;
};

export function DataTableSearch({
  className,
  placeholder,
  ...props
}: DataTableSearchProps): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();

  return (
    <InputGroup className={cn('w-full @md:w-60', className as string)}>
      <InputGroupInput
        aria-label={placeholder}
        onValueChange={(words) => table.setGlobalFilter(words)}
        placeholder={placeholder}
        type="search"
        value={String(table.state.globalFilter ?? '')}
        {...props}
      />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  );
}

type AnyColumn = ReturnType<AnyTable['getAllLeafColumns']>[number];

const labelOf = ({ id, columnDef }: AnyColumn) => {
  const { header, meta } = columnDef;
  return meta?.label ?? (typeof header === 'string' ? header : id);
};

export type DataTableFilterProps = {
  /** The id of the column whose values people choose from. */
  column: string;
  /** The values in the order they should stand. Without it they stand from A to Z. */
  choices?: readonly string[];
  className?: string;
};

export function DataTableFilter({
  column: id,
  choices: known,
  className,
}: DataTableFilterProps): React.ReactElement | null {
  'use no memo';
  const table = useDataTableContext();
  const trigger = useRef<HTMLButtonElement>(null);
  const column = table.getColumn(id);
  if (!column) return null;

  const label = labelOf(column);
  const picked = (column.getFilterValue() ?? []) as string[];
  const choices = choicesOf(column.getFacetedUniqueValues(), known);
  const isOn = picked.length > 0;
  const clear = () => {
    column.setFilterValue(undefined);
    trigger.current?.focus();
  };

  return (
    <div className={cn('relative flex max-w-full', className)} data-slot="data-table-filter">
      <Menu>
        <MenuTrigger
          ref={trigger}
          render={
            <Button
              className={cn(
                'min-w-0 shrink *:data-[slot=button-label]:truncate',
                isOn && 'pe-9 sm:pe-8'
              )}
              icon={isOn ? undefined : <PlusIcon aria-hidden="true" />}
              variant="outline"
            />
          }
        >
          {isOn && <span className="font-normal text-muted-foreground">{label} </span>}
          {isOn ? filterWords(picked, choices.length) : label}
        </MenuTrigger>
        <MenuPopup align="start" aria-label={label} className="min-w-48">
          {choices.map(({ value, count }) => (
            <MenuCheckboxItem
              checked={picked.includes(value)}
              closeOnClick={false}
              key={value}
              onCheckedChange={(on) => column.setFilterValue(toggled(picked, value, on))}
            >
              <span className="flex justify-between gap-6">
                {value}
                <span className="-me-2 text-muted-foreground tabular-nums">{count}</span>
              </span>
            </MenuCheckboxItem>
          ))}
        </MenuPopup>
      </Menu>
      {isOn && (
        <Button
          aria-label={`Clear ${label}`}
          className="absolute end-1 top-1/2 -translate-y-1/2"
          onClick={clear}
          size="icon-xs"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}

/** Takes every filter and the search away. It stands there only while there is something to take away. */
export function DataTableReset({
  children = 'Clear filters',
  ...props
}: ButtonProps): React.ReactElement | null {
  'use no memo';
  const table = useDataTableContext();
  const { columnFilters, globalFilter } = table.state;
  if (columnFilters.length === 0 && (globalFilter ?? '') === '') return null;

  const reset = () => {
    table.setColumnFilters([]);
    table.setGlobalFilter('');
  };

  return (
    <Button data-slot="data-table-reset" onClick={reset} variant="ghost" {...props}>
      {children}
    </Button>
  );
}

export function DataTableColumns({
  children = 'Columns',
  ...props
}: ButtonProps): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();

  return (
    <Menu>
      <MenuTrigger
        data-slot="data-table-columns"
        render={<Button icon={<Columns3Icon aria-hidden="true" />} variant="outline" {...props} />}
      >
        {children}
      </MenuTrigger>
      <MenuPopup align="end" aria-label="Columns" className="min-w-48">
        {table
          .getAllLeafColumns()
          .filter((column) => column.getCanHide())
          .map((column) => (
            <MenuCheckboxItem
              checked={column.getIsVisible()}
              closeOnClick={false}
              key={column.id}
              onCheckedChange={(on) => column.toggleVisibility(on)}
            >
              {labelOf(column)}
            </MenuCheckboxItem>
          ))}
      </MenuPopup>
    </Menu>
  );
}

/** How many rows are picked, across all pages. */
export function DataTablePicked({
  children,
  className,
  ...props
}: Omit<React.ComponentProps<'p'>, 'children'> & {
  children: (count: number) => ReactNode;
}): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();

  return (
    <p
      aria-live="polite"
      className={cn('flex-1 ps-3 font-semibold text-sm tabular-nums', className)}
      data-slot="data-table-picked"
      {...props}
    >
      {children(table.getSelectedRowIds().length)}
    </p>
  );
}

/** Unticks every row, then puts the focus back on the box that ticks them all. */
export function DataTableUnpick({ children = 'Clear', ...props }: ButtonProps): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();

  return (
    <Button
      data-slot="data-table-unpick"
      onClick={({ currentTarget }) => {
        const frame = currentTarget.closest('[data-slot=frame]');
        frame?.querySelector<HTMLElement>('th [role=checkbox]')?.focus();
        table.resetRowSelection(true);
      }}
      variant="ghost"
      {...props}
    >
      {children}
    </Button>
  );
}

const ariaSort = { asc: 'ascending', desc: 'descending' } as const;

type SortWordsProps = { sorted: false | 'asc' | 'desc'; next: 'asc' | 'desc'; children: ReactNode };

// The arrow always has its place, so no column moves when people sort. Over numbers it stands before
// the word, and the word stays above the last digit. At rest it shows where a press would lead.
const SortWords = ({ sorted, next, children }: SortWordsProps) => {
  const Arrow = (sorted || next) === 'asc' ? ArrowUpIcon : ArrowDownIcon;

  return (
    <span className="flex items-center gap-1 [.text-end_&]:flex-row-reverse">
      {children}
      <Arrow
        aria-hidden="true"
        className={cn(
          'mx-0! size-3.5!',
          sorted === false &&
            'opacity-0! transition-opacity in-[button:focus-visible]:opacity-64! in-[button:hover]:opacity-64!'
        )}
      />
    </span>
  );
};

type AnyHeader = ReturnType<AnyTable['getHeaderGroups']>[number]['headers'][number];

const Head = ({ header }: { header: AnyHeader }) => {
  'use no memo';
  const table = useDataTableContext();
  const { column } = header;
  const sorted = column.getIsSorted();
  const words = header.isPlaceholder ? null : <table.FlexRender header={header} />;

  return (
    <TableHead
      aria-sort={sorted === false ? undefined : ariaSort[sorted]}
      className={column.columnDef.meta?.className}
    >
      {column.getCanSort() ? (
        <Button
          className={cn('-mx-2.5', sorted === false ? 'text-muted-foreground' : 'text-foreground')}
          onClick={column.getToggleSortingHandler()}
          size="sm"
          variant="ghost"
        >
          <SortWords next={column.getFirstSortDir()} sorted={sorted}>
            {words}
          </SortWords>
        </Button>
      ) : (
        words
      )}
    </TableHead>
  );
};

const Heads = () => {
  'use no memo';
  const table = useDataTableContext();

  return (
    <TableHeader>
      {table.getHeaderGroups().map(({ id, headers }) => (
        <TableRow className="hover:bg-transparent!" key={id}>
          {headers.map((header) => (
            <Head header={header} key={header.id} />
          ))}
        </TableRow>
      ))}
    </TableHeader>
  );
};

const WholeRow = ({ className, children, ...props }: React.ComponentProps<'tr'>) => {
  'use no memo';
  const table = useDataTableContext();

  return (
    <TableRow className={cn('hover:bg-transparent!', className)} {...props}>
      <TableCell className="whitespace-normal p-0!" colSpan={table.getVisibleLeafColumns().length}>
        {children}
      </TableCell>
    </TableRow>
  );
};

export type DataTableRowsProps<Row extends RowData> = Omit<
  React.ComponentProps<typeof Table>,
  'children' | 'render' | 'variant'
> & {
  /** What the table holds, such as Tickets. Screen readers say it first. */
  'aria-label': string;
  /** Stands there when no row fits: why that is, and the way out. */
  empty?: ReactNode;
  /** What a row shows below itself when people open it. */
  details?: (record: Row) => ReactNode;
  /** Where the rows scroll. For a fixed height give it a ScrollArea with a height. */
  render?: React.ComponentProps<typeof Table>['render'];
  /** More for the row itself, such as a class for a heading over a group. */
  rowProps?: (record: Row) => React.ComponentProps<'tr'>;
};

export function DataTableRows<Row extends RowData>({
  empty = <p className="px-4 py-10 text-center text-muted-foreground text-sm">Nothing fits</p>,
  details,
  rowProps,
  render = <ScrollArea clampContentMinWidth={false} />,
  ...props
}: DataTableRowsProps<Row>): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();
  const { rows } = table.getRowModel();

  return (
    <FramePanel className="overflow-hidden p-0">
      <Table render={render} {...props}>
        <Heads />
        <TableBody>
          {rows.map((row) => (
            <Fragment key={row.id}>
              <TableRow
                data-state={row.getIsSelected() ? 'selected' : undefined}
                {...rowProps?.(row.original as Row)}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    className={cn('h-12 py-0', cell.column.columnDef.meta?.className)}
                    key={cell.id}
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
              {details && row.getIsExpanded() && (
                <WholeRow className="bg-muted/48">
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none starting:grid-rows-[0fr]">
                    <div className="min-h-0 overflow-hidden">{details(row.original as Row)}</div>
                  </div>
                </WholeRow>
              )}
            </Fragment>
          ))}
          {rows.length === 0 && <WholeRow>{empty}</WholeRow>}
        </TableBody>
      </Table>
    </FramePanel>
  );
}

const barWidths = ['w-3/5', 'w-2/5', 'w-1/2', 'w-1/3'];

export type DataTableLoadingProps = Omit<
  React.ComponentProps<typeof Table>,
  'children' | 'variant'
> & {
  'aria-label': string;
  /** As many rows as the page will have, so nothing below moves when they come. */
  rows: number;
};

/** Stands in place of the rows while they are on their way. The column names are there already. */
export function DataTableLoading({ rows, ...props }: DataTableLoadingProps): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();
  const columns = table.getVisibleLeafColumns();

  return (
    <FramePanel className="overflow-hidden p-0">
      <Table aria-busy="true" {...props}>
        <Heads />
        <TableBody aria-hidden="true">
          {Array.from({ length: rows }, (_, row) => row + 1).map((row) => (
            <TableRow
              className="hover:bg-transparent!"
              key={row}
              style={{ opacity: Math.max(0.24, 1 - (row - 1) * 0.12) }}
            >
              {columns.map((column, place) => (
                <TableCell
                  className={cn('h-12 py-0', column.columnDef.meta?.className)}
                  key={column.id}
                >
                  <Skeleton
                    className={cn(
                      'inline-block h-3 min-w-8 rounded-full align-middle',
                      barWidths.at((row + place) % barWidths.length)
                    )}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </FramePanel>
  );
}

export type DataTableCardsProps<Row extends RowData> = Omit<
  React.ComponentProps<'ul'>,
  'children'
> & {
  'aria-label': string;
  empty?: ReactNode;
  /** Draws one row, where there is no room for columns. */
  children: (record: Row) => ReactNode;
};

/** The same rows as a list, for a phone. Show one of the two by the width of the frame: @max-md:hidden
 *  on DataTableRows and @md:hidden here. */
export function DataTableCards<Row extends RowData>({
  className,
  empty,
  children,
  ...props
}: DataTableCardsProps<Row>): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();
  const { rows } = table.getRowModel();

  return (
    <FramePanel className={cn('overflow-hidden p-0', className)}>
      {rows.length === 0 ? (
        empty
      ) : (
        <ul {...props}>
          {rows.map((row) => (
            <li className="border-t px-4 py-3 first:border-t-0" key={row.id}>
              {children(row.original as Row)}
            </li>
          ))}
        </ul>
      )}
    </FramePanel>
  );
}

export function DataTableFooter({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <FrameFooter
      className={cn('flex min-h-11 items-center gap-2 ps-4 pe-1 pt-2 pb-1', className)}
      data-slot="data-table-footer"
      {...props}
    />
  );
}

export type DataTableCountProps = Omit<React.ComponentProps<'p'>, 'children'> & {
  /** What the rows are, in the plural: tickets. */
  noun: string;
  /** Your own words, for another language. */
  children?: (count: CountWords) => ReactNode;
};

export function DataTableCount({
  noun,
  children = countWords,
  className,
  ...props
}: DataTableCountProps): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();
  const found = table.getRowCount();
  // With pages from a server only the server knows how many there are.
  const total = table.options.manualPagination ? found : table.getCoreRowModel().rows.length;

  return (
    <p
      aria-live="polite"
      className={cn('flex-1 text-muted-foreground text-sm tabular-nums', className)}
      data-slot="data-table-count"
      {...props}
    >
      {children({ ...rangeOf({ ...table.state.pagination, found }), found, total, noun })}
    </p>
  );
}

export function DataTablePages({
  className,
  ...props
}: Omit<React.ComponentProps<'nav'>, 'children'>): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();
  const pages = Math.max(1, table.getPageCount());

  return (
    <nav
      aria-label="Pages"
      className={cn('flex items-center gap-2', className)}
      data-slot="data-table-pages"
      {...props}
    >
      <p className="text-muted-foreground text-sm tabular-nums @max-xs:sr-only">
        Page {table.state.pagination.pageIndex + 1} of {pages.toLocaleString('en')}
      </p>
      <Button
        aria-label="Previous page"
        disabled={!table.getCanPreviousPage()}
        focusableWhenDisabled
        onClick={() => table.previousPage()}
        size="icon"
        variant="outline"
      >
        <ChevronLeftIcon aria-hidden="true" />
      </Button>
      <Button
        aria-label="Next page"
        disabled={!table.getCanNextPage()}
        focusableWhenDisabled
        onClick={() => table.nextPage()}
        size="icon"
        variant="outline"
      >
        <ChevronRightIcon aria-hidden="true" />
      </Button>
    </nav>
  );
}

type HeadOf<Row extends RowData> = HeaderContext<DataTableFeatures, Row, unknown>;
type CellOf<Row extends RowData> = CellContext<DataTableFeatures, Row, unknown>;

/** A column of boxes. Shift and a click tick everything in between. `nameOf` says which row a box
 *  belongs to. */
export const pickColumn = <Row extends RowData>(nameOf: (record: Row) => string) => ({
  id: 'pick',
  enableHiding: false,
  enableSorting: false,
  meta: { className: 'pe-1!' },
  header: ({ table }: HeadOf<Row>) => {
    const hasAll = table.getIsAllPageRowsSelected();
    return (
      <Checkbox
        aria-label="All rows on this page"
        checked={hasAll}
        // The engine says "some" when all of them are picked, too.
        indeterminate={!hasAll && table.getIsSomePageRowsSelected()}
        onCheckedChange={(on) => table.toggleAllPageRowsSelected(on)}
      />
    );
  },
  cell: ({ row }: CellOf<Row>) => (
    <Checkbox
      aria-label={nameOf(row.original)}
      checked={row.getIsSelected()}
      disabled={!row.getCanSelect()}
      onCheckedChange={(checked, { event }) =>
        row.getToggleSelectedHandler()({
          target: { checked },
          shiftKey: 'shiftKey' in event && event.shiftKey,
        })
      }
    />
  ),
});

/** A column with the button that opens a row. What is inside comes from `details`, or it is the rows
 *  below this one. A row that cannot open has no button. */
export const openColumn = <Row extends RowData>(nameOf: (record: Row) => string) => ({
  id: 'open',
  enableHiding: false,
  enableSorting: false,
  meta: { className: 'w-px pe-0' },
  header: () => <span className="sr-only">Details</span>,
  cell: ({ row }: CellOf<Row>) =>
    row.getCanExpand() && (
      <Button
        aria-expanded={row.getIsExpanded()}
        aria-label={`Details of ${nameOf(row.original)}`}
        className="-ms-1"
        onClick={() => row.toggleExpanded()}
        size="icon-sm"
        variant="ghost"
      >
        <ChevronRightIcon
          aria-hidden="true"
          className={cn(
            'transition-transform duration-200 ease-out motion-reduce:transition-none rtl:-scale-x-100',
            row.getIsExpanded() && 'rotate-90'
          )}
        />
      </Button>
    ),
});

/** Keeps the first column in place while the others scroll. Give it to DataTableRows as className.
 *  A control in another column stops 176 px before the edge, so the focus never goes under the first. */
export const firstColumnStays =
  '[&_:is(th,td):first-child]:sticky [&_:is(th,td):first-child]:start-0 [&_:is(th,td):first-child]:z-1 [&_:is(th,td):first-child]:bg-background [&_:is(th,td):first-child]:shadow-[1px_0_var(--border)] [&_:is(th,td):not(:first-child)_*]:scroll-ms-44';

/** Keeps the column names in place while the rows scroll below them, in a table with a height. A
 *  control in a row stops below them, so the focus never goes under the names. */
export const headerStays =
  '[&_th]:sticky [&_th]:top-0 [&_th]:z-1 [&_th]:bg-background [&_th]:shadow-[0_1px_var(--border)] [&_td_*]:scroll-mt-11';
