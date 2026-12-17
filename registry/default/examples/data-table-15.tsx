'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  DataTable,
  DataTableRows,
  DataTableTitle,
  DataTableTools,
} from '@/registry/default/ui/data-table';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const firstLaptops = [
  { code: 'LT-140', state: 'In use' },
  { code: 'LT-152', state: 'In use' },
  { code: 'LT-161', state: 'In stock' },
  { code: 'LT-166', state: 'In repair' },
];

type Laptop = (typeof firstLaptops)[number];

const tones = { 'In stock': 'success', 'In repair': 'warning' } as const;

// Where a laptop can go from here.
const moves: Record<string, { name: string; state: string }[]> = {
  'In use': [
    { name: 'Take it back', state: 'In stock' },
    { name: 'Send it to repair', state: 'In repair' },
  ],
  'In stock': [
    { name: 'Give it to somebody', state: 'In use' },
    { name: 'Send it to repair', state: 'In repair' },
  ],
  'In repair': [{ name: 'It works again', state: 'In stock' }],
};

type MovesProps = { laptop: Laptop; onMove: (state: string) => void };

const Moves = ({ laptop: { code, state }, onMove }: MovesProps) => (
  <Menu>
    <MenuTrigger
      render={<Button aria-label={`Actions for ${code}`} size="icon-sm" variant="ghost" />}
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end">
      {moves[state]?.map((move) => (
        <MenuItem key={move.name} onClick={() => onMove(move.state)}>
          {move.name}
        </MenuItem>
      ))}
    </MenuPopup>
  </Menu>
);

const column = columnsFor<Laptop>();

const columnsWith = (onMove: (code: string, state: string) => void) =>
  column.columns([
    column.accessor('code', { header: 'Laptop', meta: { className: 'font-medium' } }),
    column.accessor('state', {
      header: 'State',
      cell: ({ getValue }) => (
        <Badge variant={tones[getValue() as keyof typeof tones] ?? 'secondary'}>{getValue()}</Badge>
      ),
    }),
    column.display({
      id: 'moves',
      header: () => <span className="sr-only">Actions</span>,
      meta: { className: 'w-px text-end' },
      cell: ({ row: { original } }) => (
        <Moves laptop={original} onMove={(state) => onMove(original.code, state)} />
      ),
    }),
  ]);

export function DataTable15() {
  const [laptops, setLaptops] = useState(firstLaptops);
  const [columns] = useState(() =>
    columnsWith((code, state) =>
      setLaptops((current) =>
        current.map((laptop) => (laptop.code === code ? { ...laptop, state } : laptop))
      )
    )
  );
  const table = useDataTable({ data: laptops, columns, getRowId: ({ code }) => code });

  return (
    <DataTable className="max-w-md" table={table}>
      <DataTableTools>
        <DataTableTitle>Laptops in Cork</DataTableTitle>
      </DataTableTools>
      <DataTableRows aria-label="Laptops in Cork" />
    </DataTable>
  );
}
