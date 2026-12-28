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
  label?: string;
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

export const columnsFor = <Row extends RowData>() => createColumnHelper<DataTableFeatures, Row>();

const defaultColumn = { filterFn: 'arrHas' } as const;
const everyRowOpens = () => true;
const everyRow = Number.MAX_SAFE_INTEGER;

type DataTableOptions<Row extends RowData> = Omit<
  TableOptions<DataTableFeatures, Row>,
  'features'
> & {
  pageSize?: number;
};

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

export const rangeOf = ({ pageIndex, pageSize, found }: Range) => ({
  from: found === 0 ? 0 : pageIndex * pageSize + 1,
  to: Math.min((pageIndex + 1) * pageSize, found),
});

export type CountWords = { from: number; to: number; found: number; total: number; noun: string };

const write = (count: number) => count.toLocaleString('en');

export const countWords = ({ from, to, found, total, noun }: CountWords) => {
  if (to - from + 1 < found) return `${write(from)} to ${write(to)} of ${write(found)} ${noun}`;
  return found < total ? `${write(found)} of ${write(total)} ${noun}` : `${write(total)} ${noun}`;
};

export const filterWords = (picked: readonly string[], all: number) =>
  picked.length > 2 ? `${picked.length} of ${all}` : picked.join(', ');

export const choicesOf = (
  counts: ReadonlyMap<unknown, number>,
  known?: readonly string[]
): { value: string; count: number }[] =>
  (known ?? [...counts.keys()].map(String).toSorted((a, b) => a.localeCompare(b, 'en'))).map(
    (value) => ({ value, count: counts.get(value) ?? 0 })
  );

export const toggled = (picked: readonly string[], value: string, on: boolean) =>
  on ? [...picked, value] : picked.filter((other) => other !== value);
