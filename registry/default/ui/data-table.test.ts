import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { columnsFor, type DataTableInstance, useDataTable } from '../lib/data-table';
import { DataTable, DataTableCount, DataTableRows, pickColumn } from './data-table';

type Order = { id: string; total: number; lines?: Order[] };
type Options = Partial<Parameters<typeof useDataTable<Order>>[0]>;

const orders: Order[] = [
  { id: 'PO-1', total: 40 },
  { id: 'PO-2', total: 900 },
  { id: 'PO-3', total: 12 },
];
const column = columnsFor<Order>();
const columns = column.columns([
  column.accessor('id', { header: 'Order' }),
  column.accessor('total', { header: 'Total' }),
]);

// Draws the table once, and gives back the HTML and the table itself.
const draw = (options: Options = {}) => {
  const found: { table?: DataTableInstance<Order> } = {};
  const Orders = () => {
    const table = useDataTable({ data: orders, columns, getRowId: ({ id }) => id, ...options });
    Object.assign(found, { table });
    return make(
      DataTable<Order>,
      { table },
      make(DataTableRows<Order>, {
        'aria-label': 'Orders',
        details: ({ id }) => `Inside ${id}`,
      }),
      make(DataTableCount, { noun: 'orders' })
    );
  };
  const html = renderToStaticMarkup(make(Orders));
  if (!found.table) throw new Error('The table was not drawn.');
  return { html, table: found.table };
};

const openIn = (table: DataTableInstance<Order>) =>
  table
    .getCoreRowModel()
    .flatRows.filter((row) => row.getIsExpanded())
    .map(({ id }) => id);

describe('a row that opens', () => {
  it('opens, closes and opens again', () => {
    const { table } = draw();
    const toggle = () => table.getRow('PO-2').toggleExpanded();
    toggle();
    expect(openIn(table)).toEqual(['PO-2']);
    toggle();
    expect(openIn(table)).toEqual([]);
    toggle();
    expect(openIn(table)).toEqual(['PO-2']);
  });

  it('shows its details', () => {
    const { html } = draw({ initialState: { expanded: { 'PO-2': true } } });
    expect(html).toContain('Inside PO-2');
    expect(html).not.toContain('Inside PO-1');
  });

  it('opens only where rows stand below it, when some do', () => {
    const { table } = draw({
      data: [{ id: 'PO-1', total: 40, lines: [{ id: 'PO-1a', total: 40 }] }],
      getSubRows: ({ lines }) => lines,
    });
    expect(table.getRow('PO-1').getCanExpand()).toBe(true);
    expect(table.getRow('PO-1a').getCanExpand()).toBe(false);
  });

  it('can be told which rows open', () => {
    const { table } = draw({ getRowCanExpand: ({ original }) => original.total > 100 });
    expect(table.getRow('PO-1').getCanExpand()).toBe(false);
    expect(table.getRow('PO-2').getCanExpand()).toBe(true);
  });
});

describe('the box that picks every row', () => {
  const withBoxes = column.columns([column.display(pickColumn<Order>(({ id }) => id)), ...columns]);
  const boxFor = (picked: string[], options: Options = {}) => {
    const rowSelection = Object.fromEntries(picked.map((id) => [id, true as const]));
    const { html } = draw({ columns: withBoxes, initialState: { rowSelection }, ...options });
    return html.match(/<th[^>]*>.*?aria-checked="(\w+)"/)?.at(1);
  };

  it('is empty, has a line or has a tick', () => {
    expect(boxFor([])).toBe('false');
    expect(boxFor(['PO-1'])).toBe('mixed');
    expect(boxFor(['PO-1', 'PO-2', 'PO-3'])).toBe('true');
  });

  it('has a tick when only rows are left that nobody can pick', () => {
    const enableRowSelection: Options['enableRowSelection'] = ({ id }) => id !== 'PO-3';
    expect(boxFor(['PO-1', 'PO-2'], { enableRowSelection })).toBe('true');
  });

  it('is empty when the table is', () => {
    expect(boxFor([], { data: [] })).toBe('false');
  });
});

describe('the rows', () => {
  it('stand in the order of the sorted column, which says so', () => {
    const { html } = draw({ initialState: { sorting: [{ id: 'total', desc: true }] } });
    expect(html.match(/PO-\d/g)).toEqual(['PO-2', 'PO-1', 'PO-3']);
    expect(html).toContain('aria-sort="descending"');
  });

  it('keep what a filter names, and the count tells the rest', () => {
    const { html } = draw({ initialState: { columnFilters: [{ id: 'id', value: ['PO-3'] }] } });
    expect(html.match(/PO-\d/g)).toEqual(['PO-3']);
    expect(html).toContain('1 of 3 orders');
  });

  it('say when none is left', () => {
    const { html } = draw({ initialState: { globalFilter: 'printer' } });
    expect(html).toContain('Nothing fits');
  });
});
