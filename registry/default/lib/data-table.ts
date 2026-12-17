// The engine of Data table: which parts of TanStack Table it uses, and the plain rules for its words.
// To group rows, pin or resize columns, add that feature to dataTableFeatures.

import {
  columnFacetingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrHas,
  filterFn_includesString,
  globalFilteringFeature,
  type ReactTable,
  type RowData,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  type TableOptions,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';

export type DataColumnMeta = {
  /** The name of the column, where its header is not plain text. */
  label?: string;
  /** Classes for the header and for every cell, such as text-end for numbers. */
  className?: string;
};

export const dataTableFeatures = tableFeatures({
  columnMeta: {} as DataColumnMeta,
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { arrHas: filterFn_arrHas, includesString: filterFn_includesString },
  columnFacetingFeature,
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  columnVisibilityFeature,
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
});

export type DataTableFeatures = typeof dataTableFeatures;
export type DataTableInstance<Row extends RowData> = ReactTable<DataTableFeatures, Row>;

/** Builds the columns of a table, with the types of one row. */
export const columnsFor = <Row extends RowData>() => createColumnHelper<DataTableFeatures, Row>();

// A filter keeps the rows whose value is one of those people ticked.
const defaultColumn = { filterFn: 'arrHas' } as const;
const everyRowOpens = () => true;
const everyRow = Number.MAX_SAFE_INTEGER;

type DataTableOptions<Row extends RowData> = Omit<
  TableOptions<DataTableFeatures, Row>,
  'features'
> & {
  /** Rows per page. Without it all rows stand on one page. */
  pageSize?: number;
};

/** Keep data and columns outside the component or in state: new ones on every render start the table
 *  over every time. Every row can open, unless rows stand below others: then only those that have
 *  some. What people opened stays open when the data changes. */
export const useDataTable = <Row extends RowData>({
  pageSize = everyRow,
  initialState,
  ...options
}: DataTableOptions<Row>) =>
  useTable<DataTableFeatures, Row>({
    features: dataTableFeatures,
    autoResetExpanded: false,
    defaultColumn,
    enableSortingRemoval: false,
    getRowCanExpand: options.getSubRows ? undefined : everyRowOpens,
    globalFilterFn: 'includesString',
    isRowRangeSelectionEvent: (event) => (event as { shiftKey?: boolean }).shiftKey === true,
    ...options,
    initialState: { pagination: { pageIndex: 0, pageSize }, ...initialState },
  });

type Range = { pageIndex: number; pageSize: number; found: number };

/** The first and the last row on the page, as people count: from 1. */
export const rangeOf = ({ pageIndex, pageSize, found }: Range) => ({
  from: found === 0 ? 0 : pageIndex * pageSize + 1,
  to: Math.min((pageIndex + 1) * pageSize, found),
});

export type CountWords = { from: number; to: number; found: number; total: number; noun: string };

const write = (count: number) => count.toLocaleString('en');

/** "1 to 8 of 214 parts" on a page, "5 of 25 tickets" when a filter hides some, "4 servers" when all
 *  rows are there. */
export const countWords = ({ from, to, found, total, noun }: CountWords) => {
  if (to - from + 1 < found) return `${write(from)} to ${write(to)} of ${write(found)} ${noun}`;
  return found < total ? `${write(found)} of ${write(total)} ${noun}` : `${write(total)} ${noun}`;
};

/** What a filter says about itself: the names of up to two choices, then only how many. */
export const filterWords = (picked: readonly string[], all: number) =>
  picked.length > 2 ? `${picked.length} of ${all}` : picked.join(', ');

/** The choices of a filter: in the given order, or the values that stand in the column, from A to Z. */
export const choicesOf = (
  counts: ReadonlyMap<unknown, number>,
  known?: readonly string[]
): { value: string; count: number }[] =>
  (known ?? [...counts.keys()].map(String).toSorted((a, b) => a.localeCompare(b, 'en'))).map(
    (value) => ({ value, count: counts.get(value) ?? 0 })
  );

export const toggled = (picked: readonly string[], value: string, on: boolean) =>
  on ? [...picked, value] : picked.filter((other) => other !== value);
