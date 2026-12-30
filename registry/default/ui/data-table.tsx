'use client';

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

type AnyTable = DataTableInstance<RowData>;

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
  picked?: ReactNode;
};

const isSeen = (element: Element) => element.getClientRects().length > 0;

const focusFirstSeen = (frame: Element, selector: string) =>
  [...frame.querySelectorAll<HTMLElement>(selector)].find(isSeen)?.focus();

const handsFocusTo = (selector: string) => (part: HTMLElement | null) => () => {
  const frame = part?.closest('[data-slot=frame]');
  if (!frame || !part?.contains(document.activeElement)) return;
  queueMicrotask(() => focusFirstSeen(frame, selector));
};
const toFirstBox = handsFocusTo('[data-slot=frame-panel] [role=checkbox]:not([data-disabled])');
const toFirstFilter = handsFocusTo('[data-slot=data-table-filter] button');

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
      {hasPicked ? (
        <div className="contents" ref={toFirstBox}>
          {picked}
        </div>
      ) : (
        children
      )}
    </FrameHeader>
  );
}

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
  column: string;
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
                'min-w-0 shrink justify-start *:data-[slot=button-label]:truncate',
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
    <Button
      data-slot="data-table-reset"
      onClick={reset}
      ref={toFirstFilter}
      variant="ghost"
      {...props}
    >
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

export function DataTableUnpick({ children = 'Clear', ...props }: ButtonProps): React.ReactElement {
  'use no memo';
  const table = useDataTableContext();

  return (
    <Button
      data-slot="data-table-unpick"
      onClick={() => table.resetRowSelection(true)}
      variant="ghost"
      {...props}
    >
      {children}
    </Button>
  );
}

const ariaSort = { asc: 'ascending', desc: 'descending' } as const;

type SortWordsProps = { sorted: false | 'asc' | 'desc'; next: 'asc' | 'desc'; children: ReactNode };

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
  'aria-label': string;
  empty?: ReactNode;
  details?: (record: Row) => ReactNode;
  render?: React.ComponentProps<typeof Table>['render'];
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
                  <div className="grid animate-unfold grid-rows-[1fr] motion-reduce:animate-none">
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
  rows: number;
};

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
  children: (record: Row) => ReactNode;
};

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
            <li
              className="border-t px-4 py-3 first:border-t-0 data-[state=selected]:bg-[color-mix(in_srgb,var(--background),var(--primary)_8%)]"
              data-state={row.getIsSelected() ? 'selected' : undefined}
              key={row.id}
            >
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
  noun: string;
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

export const firstColumnStays =
  '[&_:is(th,td):first-child]:sticky [&_:is(th,td):first-child]:start-0 [&_:is(th,td):first-child]:z-1 [&_:is(th,td):first-child]:bg-background [&_:is(th,td):first-child]:shadow-[1px_0_var(--border)] [&_:is(th,td):not(:first-child)_*]:scroll-ms-44';

export const headerStays =
  '[&_th]:sticky [&_th]:top-0 [&_th]:z-1 [&_th]:bg-background [&_th]:shadow-[0_1px_var(--border)] [&_td_*]:scroll-mt-11';
